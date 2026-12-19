import { chromium, expect } from "@playwright/test";
import { MongoMemoryServer } from "mongodb-memory-server-core";
import { MongoClient } from "mongodb";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { once } from "node:events";

// The Resend SDK targets this test-only loopback server. No live mail or credentials.
const messages = [];
let failCustomer = true;
const sink = createServer(async (req, res) => {
  let body = "";
  for await (const part of req) body += part;
  const message = JSON.parse(body);
  messages.push(message);
  res.setHeader("content-type", "application/json");
  if (failCustomer && message.to.includes("customer@example.com")) {
    res
      .writeHead(503)
      .end(
        JSON.stringify({ message: "Test outage", name: "application_error" }),
      );
  } else res.end(JSON.stringify({ id: randomUUID() }));
});
const mongo = await MongoMemoryServer.create();
const client = new MongoClient(mongo.getUri());
const leads = client.db("test").collection("enquiries");
const password = randomUUID();
sink.listen(0, "127.0.0.1");
await once(sink, "listening");
const port = process.env.TEST_PORT || "3198";
const baseURL = `http://127.0.0.1:${port}`;
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_ENV: "production",
      MONGODB_URI: mongo.getUri(),
      MONGODB_DB: "test",
      RESEND_BASE_URL: `http://127.0.0.1:${sink.address().port}`,
      RESEND_FROM: "editor@example.com",
      RESEND_API_KEY: "test-only",
      ADMIN_EMAIL: "admin@example.com",
      ADMIN_USERNAME: "editor",
      ADMIN_PASSWORD: password,
    },
  },
);
let browser;
try {
  await expect
    .poll(async () => {
      if (server.exitCode !== null) throw Error("Test server exited");
      return fetch(baseURL)
        .then((r) => r.status)
        .catch(() => 0);
    })
    .toBe(200);
  browser = await chromium.launch();
  const page = await browser.newPage({ baseURL });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(8000);
  const request = page.request;
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const paths = Array.from(
    sitemap.matchAll(/<loc>https:\/\/www\.cliprovo\.com(.*?)<\/loc>/g),
    (m) => m[1],
  );
  expect(paths.length).toBeGreaterThanOrEqual(18);
  expect(paths).not.toContain("/admin/");
  expect(sitemap).not.toContain("clipprovo.com");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://www.cliprovo.com/sitemap.xml");
  const titles = new Set();
  for (const path of paths) {
    const html = await (await request.get(path)).text();
    expect(
      html.includes(`rel="canonical" href="https://www.cliprovo.com${path}"`),
      path,
    ).toBeTruthy();
    expect(html.match(/<h1[\s>]/g), path).toHaveLength(1);
    expect(html.includes("application/ld+json"), path).toBeTruthy();
    titles.add(html.match(/<title>(.*?)<\/title>/)?.[1]);
  }
  expect(titles.size).toBe(paths.length);
  const listing = await (await request.get("/blog/")).text();
  const articles = new Set(
    Array.from(listing.matchAll(/href="(\/blog\/[^"]+\/)"/g), (m) => m[1]),
  );
  expect(articles.size).toBeGreaterThanOrEqual(5);
  for (const article of articles) {
    const html = await (await request.get(article)).text();
    if (!paths.includes(article))
      expect(html).toContain('name="robots" content="noindex');
    expect(html).toContain("BlogPosting");
  }
  console.log("SEO checks:", paths.length, "canonical URLs");
  const faqPaths = new Set([...paths, "/blog/", ...articles]);
  faqPaths.delete("/privacy-policy/");
  faqPaths.delete("/terms-and-conditions/");
  const allQuestions = new Set();
  for (const path of faqPaths) {
    await page.goto(path);
    const faq = page.locator("#faq");
    const items = await faq.locator("details").evaluateAll((nodes) =>
      nodes.map((node) => ({
        name: node.querySelector("summary").textContent.trim(),
        text: node.querySelector("p").textContent.trim(),
      })),
    );
    expect(items.length, path).toBeGreaterThanOrEqual(
      path.startsWith("/services/") ? 5 : 3,
    );
    const schema = JSON.parse(
      await faq.locator('script[type="application/ld+json"]').textContent(),
    );
    expect(schema["@type"]).toBe("FAQPage");
    expect(
      schema.mainEntity.map(({ name, acceptedAnswer }) => ({
        name,
        text: acceptedAnswer.text,
      })),
    ).toEqual(items);
    for (const { name } of items) {
      expect(allQuestions.has(name), name).toBeFalsy();
      allQuestions.add(name);
    }
  }
  await page.goto("/services/youtube-video-editing/#faq");
  const first = page.locator("#faq details").first();
  await expect(first.locator("p")).toBeVisible();
  await first.locator("summary").press("Enter");
  await expect(first.locator("p")).toBeHidden();
  await first.locator("summary").press("Space");
  await expect(first.locator("p")).toBeVisible();
  await page.locator("#faq a").click();
  await expect(page.locator("form [name=service]")).toHaveValue(
    "YouTube Video Editing",
  );
  console.log(
    "FAQ content, structured data, keyboard and CTA:",
    allQuestions.size,
    "questions across",
    faqPaths.size,
    "pages",
  );
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const url of [
      "/",
      "/services/youtube-video-editing/",
      "/portfolio/",
      "/contact/",
      "/blog/",
    ]) {
      await page.goto(url);
      const last = page.locator("#faq details").last();
      await last.locator("summary").click();
      await expect(last.locator("p")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        `${url} at ${width}`,
      ).toBe(width);
    }
  }
  console.log("Responsive overflow checks passed");
  await page.goto("/");
  await page.getByText("Watch Showreel").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect
    .poll(() => page.locator("video").evaluate((v) => v.readyState))
    .toBeGreaterThan(1);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Podcasts", exact: true }).click();
  await page.getByRole("button", { name: "Play On Air" }).click();
  await expect(page.locator("video")).toHaveAttribute("src", /studio\.mp4/);
  await page.getByLabel("Close video").click();
  await page.getByRole("link", { name: "Get Your Video Edited" }).click();
  await expect(page.locator("form [name=service]")).toBeVisible();
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: "Play Beyond the Ridge" }).click();
  await page.getByRole("dialog").getByText("Discuss Your Project").click();
  await expect(page.locator("form [name=service]")).toBeVisible();
  console.log("Showreel, modal and portfolio filter passed");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?utm_source=example&utm_campaign=launch");
  await page.getByLabel("Toggle navigation").click();
  await page.getByRole("button", { name: "Services", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Main" })
    .getByText("Podcast Video Editing")
    .click();
  await page
    .getByRole("link", { name: "Discuss Your Project" })
    .first()
    .click();
  await expect(page.locator("[name=service]")).toHaveValue(
    "Podcast Video Editing",
  );
  await page.getByText("Submit Enquiry").click();
  expect(
    await page.locator("form").evaluate((form) => form.checkValidity()),
  ).toBe(false);
  const data = {
    name: "Test Customer",
    email: "customer@example.com",
    country: "United States",
    service: "Podcast Video Editing",
    description: "Please edit my next interview.",
    company: "Example",
    website: "https://example.com",
    reference: "https://example.com/video",
    duration: "15 minutes",
    delivery: "2030-01-23",
    frequency: "Monthly",
  };
  for (const [key, value] of Object.entries(data)) {
    const field = page.locator(`form [name=${key}]`);
    if (["country", "frequency", "service"].includes(key))
      await field.selectOption({ label: value });
    else await field.fill(value);
  }
  await page.route("**/api/enquiries/", (route) => route.abort(), { times: 1 });
  await page.getByText("Submit Enquiry").click();
  await expect(page.getByText(/couldn’t confirm/)).toBeVisible();
  await page.getByText("Submit Enquiry").click();
  await expect(page.getByText("Enquiry received")).toBeVisible();
  await expect
    .poll(() =>
      leads.countDocuments({ customerMail: "failed", adminMail: "sent" }),
    )
    .toBe(1);
  const lead = await leads.findOne();
  expect(lead).toMatchObject({
    ...data,
    status: "New",
    landingPage: "/",
    servicePage: "/services/podcast-video-editing/",
    utm: { utm_source: "example", utm_campaign: "launch" },
  });
  expect(messages).toHaveLength(2);
  expect(messages.every((m) => m.text.includes(lead._id))).toBeTruthy();
  const submit = (body) =>
    request.post("/api/enquiries/", {
      data: { ...data, requestId: lead.requestId, ...body },
    });
  expect((await submit({ email: "wrong" })).status()).toBe(400);
  expect((await submit({ fax: "spam" })).status()).toBe(400);
  expect((await submit({ website: "not a URL" })).status()).toBe(400);
  expect((await submit({})).status()).toBe(200);
  expect(await leads.countDocuments()).toBe(1);
  console.log(
    "Enquiry, validation, notification failure and safe retry passed",
  );

  await page.setViewportSize({ width: 1280, height: 900 });
  expect((await request.get("/admin/export/")).status()).toBe(401);
  await page.goto("/admin/");
  await page.getByLabel("Username").fill("editor");
  await page.getByLabel("Password").fill(password);
  await page.getByText("Sign in", { exact: true }).click();
  const customer = page
    .locator("summary")
    .getByText("Test Customer", { exact: true });
  await expect(customer).toBeVisible();
  await page.getByLabel("Search").fill("Test Customer");
  await page
    .locator("select[name=country]")
    .first()
    .selectOption({ label: data.country });
  await page
    .locator("select[name=service]")
    .first()
    .selectOption({ label: data.service });
  await page.getByText("Filter", { exact: true }).click();
  await page.waitForURL(/q=Test/);
  await customer.click();
  await page.locator("details select").selectOption("Contacted");
  await page.getByLabel("Internal notes").fill("=internal, note");
  await page.getByText("Save changes").click();
  await expect
    .poll(() =>
      leads.countDocuments({ status: "Contacted", notes: "=internal, note" }),
    )
    .toBe(1);
  failCustomer = false;
  await page.getByText("Retry unsent notifications").click();
  await expect
    .poll(() => leads.countDocuments({ customerMail: "sent" }))
    .toBe(1);
  expect(messages).toHaveLength(3);
  const csv = await request.get(
    await page.getByText("Export CSV").getAttribute("href"),
  );
  expect(await csv.text()).toContain(`"'=internal, note"`);
  await page.getByText("Sign out").click();
  await expect(page.getByLabel("Username")).toBeVisible();
  expect((await request.get("/admin/export/")).status()).toBe(401);
  const minimal = {
    name: "Another Customer",
    email: "other@example.com",
    country: "United Kingdom",
    description: "Edit a short interview",
    service: "YouTube Video Editing",
    requestId: randomUUID(),
  };
  expect(
    (await request.post("/api/enquiries/", { data: minimal })).status(),
  ).toBe(201);
  await expect
    .poll(() =>
      leads.countDocuments({
        email: minimal.email,
        adminMail: "sent",
        customerMail: "sent",
      }),
    )
    .toBe(1);
  expect(errors).toEqual([]);
  console.log(
    "Admin gate, filters, notes, status, mail retry, CSV and logout passed",
  );
} finally {
  await browser?.close();
  server.kill();
  sink.close();
  await client.close();
  await mongo.stop();
}
