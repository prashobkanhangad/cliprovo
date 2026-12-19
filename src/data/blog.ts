import type { Questions } from "./faqs";

export type Article = {
  slug: string;
  title: string;
  category: string;
  image: string;
  intro: string;
  sections: [string, string][];
  faq: Questions;
  service: string;
  published?: string;
};
export const author = "cliprovo Editorial";
export const blogPath = (post: Article) => `/blog/${post.slug}/`;
export const readingTime = (post: Article) =>
  Math.ceil(
    [post.intro, ...post.sections.flat()].join(" ").split(/\s+/).length / 210,
  );
export const articles: Article[] = [
  {
    slug: "choose-a-video-editing-service",
    title: "How to Choose the Right Video Editing Service",
    category: "Planning",
    image: "editing",
    service: "corporate-video-editing",
    intro:
      "Instead of comparing showreels alone, ask what it would be like to hand over your next project. A beautiful montage tells you very little about the experience of reviewing a twenty-minute interview.",
    faq: [
      [
        "What should I look for beyond a showreel?",
        "Ask to watch a full video similar to yours. Check how the editor handles a quiet stretch, a difficult explanation and the ending. Those moments reveal pacing decisions that a highlights montage can hide.",
      ],
      [
        "What makes a good trial project?",
        "Choose a short but representative sequence with a typical editing challenge, such as two speakers and a screen recording. Agree on a brief, a review point and the files you’ll receive before starting.",
      ],
      [
        "How can I compare two editors fairly?",
        "Give both the same goal and constraints. Compare how clearly each cut communicates the point, how each editor explains their choices and whether they address the same feedback without losing the story.",
      ],
    ],
    sections: [
      [
        "Ask for a comparable example",
        "Look for a finished piece with similar source material. Listen to the changes between speakers. Watch a full minute without sound. Can you follow the idea through captions and supporting shots?",
      ],
      [
        "Send the same brief",
        "Give each editor a short sample, a reference and a clear goal. Ask what they would remove and why. A useful answer should connect creative decisions to your viewer.",
      ],
      [
        "Agree on the handoff",
        "Confirm how feedback is collected, which exports you need and whether editable project files are part of the handoff. Name one person to approve the final version.",
      ],
    ],
  },
  {
    slug: "video-editing-project-requirements",
    title:
      "How Much Does Professional Video Editing Depend on Project Requirements?",
    category: "Planning",
    image: "camera",
    service: "promotional-video-editing",
    faq: [
      [
        "What if I don’t know how long the finished video should be?",
        "Name the viewing context instead. An editor can suggest a suitable length once they know whether someone will watch in a social feed, during onboarding or at a live event.",
      ],
      [
        "How should I describe several hours of unsorted footage?",
        "List the number of recording sessions, cameras and separate audio tracks. Flag any interviews or takes you’ve already selected so the editor knows how much material still needs reviewing.",
      ],
      [
        "Which decisions should I make before the first cut?",
        "Settle the audience, main message and must-include material first. A change in those areas can require a new structure, while details like title colors can usually wait for the design review.",
      ],
    ],
    intro:
      "A thirty-second ad can involve more editing decisions than a ten-minute talk. To plan a realistic schedule, start with what the editor needs to sort through and what the viewer needs to see.",
    sections: [
      [
        "Count the source material",
        "Three cameras recording an hour of interviews produce three hours of video to organise. Separate sound recordings, inconsistent file names and missing takes all affect the first assembly.",
      ],
      [
        "Describe the finish",
        "A reference helps distinguish a simple cut from a piece that needs tracked labels, custom animation or detailed audio repair. Add a note explaining exactly which detail matters.",
      ],
      [
        "List every delivery",
        "Specify the required aspect ratios, languages, caption files and review rounds. A single change to a product name may need to be checked in every version.",
      ],
    ],
  },
  {
    slug: "outsource-youtube-video-editing",
    title: "Why YouTube Creators Should Outsource Video Editing",
    category: "Creators",
    image: "travel",
    service: "youtube-video-editing",
    faq: [
      [
        "Can I outsource just the rough cut?",
        "Yes. Define the handoff point, such as a timeline of selected takes with synced sound. Agree on software versions and file organisation so you can continue editing without rebuilding the sequence.",
      ],
      [
        "Do I need to give an editor my channel password?",
        "No. An editor can deliver an upload-ready file for you to publish. If you also need publishing help, use the platform’s channel permissions instead of sharing a password.",
      ],
      [
        "How do I know the handoff is saving me time?",
        "Track preparation, review and correction time across a few episodes. If you keep fixing the same issue, add a concrete example to the style guide before handing over the next episode.",
      ],
    ],
    intro:
      "If an unfinished timeline regularly delays your next recording, it may be time to share the edit. The aim is to protect your voice while giving you more time to develop the next story.",
    sections: [
      [
        "Find the bottleneck",
        "Track a single episode from idea to upload. If you spend evenings syncing audio and searching for cutaways, delegate those tasks first. You can still choose the final opening.",
      ],
      [
        "Build a small style guide",
        "Send one strong episode and annotate three moments: a pause you chose to keep, a graphic that explained a point and a joke that depended on timing.",
      ],
      [
        "Review one pilot",
        "Compare the first cut with your own work. Note where the voice feels different, then turn useful feedback into repeatable instructions for the next episode.",
      ],
    ],
  },
  {
    slug: "professional-video-editing-for-businesses",
    title: "Professional Video Editing for Businesses",
    category: "Business",
    image: "city",
    service: "corporate-video-editing",
    intro:
      "A useful business video answers a specific question. An onboarding film might show a new colleague how to request access. A product demo might show a buyer how a report is built.",
    faq: [
      [
        "Should a product demo and a training video use the same edit?",
        "They can share footage, but the goals differ. A demo shows why a feature matters. Training needs the complete sequence of actions, including where to click and how to confirm success.",
      ],
      [
        "Who should approve a business video?",
        "Choose one person to make the final decision. Ask subject experts to verify facts and invite the appropriate brand, legal or accessibility reviewers before the final export.",
      ],
      [
        "How do we avoid re-recording a whole tutorial after an update?",
        "Record the screen and narration separately, and divide the process into chapters. A new interface or changed instruction can then be replaced without rebuilding the whole walkthrough.",
      ],
    ],
    sections: [
      [
        "Pick a single viewer",
        "Write the question your viewer is trying to answer. Remove background information that delays that answer, even if it featured prominently in the original presentation.",
      ],
      [
        "Separate the reviews",
        "Ask subject experts to check the rough cut for accuracy. Bring in brand reviewers when titles and colors are visible. Collect all notes against the same version.",
      ],
      [
        "Test the actual destination",
        "Watch the export in the learning platform or meeting room where it will play. Check small labels, caption placement and voice levels with the equipment your audience uses.",
      ],
    ],
  },
  {
    slug: "short-form-video-editing-guide",
    title: "Short-Form Video Editing: A Complete Guide",
    category: "Creators",
    image: "surf",
    service: "short-form-video-editing",
    faq: [
      [
        "How do I know if a clip works without the full video?",
        "Show it to someone who hasn’t seen the original. If they need to ask who is speaking or what “it” refers to, add a short setup or choose a clearer opening line.",
      ],
      [
        "Should every word appear as a separate caption?",
        "Not usually. Short phrases give viewers time to read while following the action. Reserve individual words for deliberate emphasis and check the result at normal playback speed.",
      ],
      [
        "What should I change if the opening feels slow?",
        "Try starting with the result, the strongest reaction or a specific question. Watch that version alongside the original before speeding up the entire clip.",
      ],
    ],
    intro:
      "A short clip has to introduce its subject and deliver a payoff without relying on the original video. Start with the ending: what will someone know or feel after watching?",
    sections: [
      [
        "Write a visual hook",
        "For a recipe, show the finished plate before listing ingredients. For a tutorial, open with the problem on screen. Let the first spoken line add information instead of repeating the image.",
      ],
      [
        "Cut for clarity",
        "Remove repeated setup and keep enough time to understand each action. Reframe for vertical viewing and split captions at natural phrase breaks.",
      ],
      [
        "Check on a phone",
        "Preview with the platform controls visible. Move important text away from buttons, listen on a small speaker and watch once on mute. Finish with one relevant next step.",
      ],
    ],
  },
];
