import { services } from "./catalog";
import type { Questions } from "./faqs";

type Detail = {
  title: string;
  lead: string;
  focus: string;
  body: string;
  benefits: string[];
  workflow: string[];
  faq: Questions;
  samples: string[];
  related: string[];
};
const details: Record<string, Detail> = {
  "youtube-video-editing": {
    title: "YouTube Video Editing for Creators",
    lead: "Turn A-roll, screen recordings and B-roll into a YouTube episode that delivers on the promise of your title and thumbnail.",
    focus: "Make the opening earn the next minute.",
    body: "For a tutorial, we start with the result and build a sequence viewers can follow. For a travel film, we might hold back the reveal and lead with a question. We trim repeated takes, use cutaways to clarify the story and keep sponsor segments connected to the episode.",
    benefits: [
      "A cold open tailored to the topic",
      "Screen zooms and chapter cards for complex steps",
      "A reusable look for recurring episodes",
    ],
    workflow: [
      "Send your rough title, talking points and camera files.",
      "Pick a pacing reference and flag any required sponsor language.",
      "We assemble the story, add supporting visuals and mix the voice track.",
      "Check chapter changes and sponsor cues before the upload master is delivered.",
    ],
    faq: [
      [
        "Can you turn an unscripted recording into a YouTube episode?",
        "Yes. Tell us what the viewer should learn and which moments need to stay. We can outline the story from a transcript before cutting the footage, so you can check the order without watching every take.",
      ],
      [
        "How do you decide what goes in the opening?",
        "We start with the title and thumbnail idea. If the video promises a camera comparison, for example, we might open with the two shots side by side before explaining the setup.",
      ],
      [
        "Can you keep sponsor segments in the right place?",
        "Send the approved script, any required visuals and the sponsor’s timing rules. We’ll mark the segment in the review cut so you can check the wording and placement before sign-off.",
      ],
      [
        "What should I send for a recurring channel series?",
        "Include one episode you like, your intro and end screen assets, and a note on what changes each week. If a recurring joke or pause matters to your audience, flag it so we keep it.",
      ],
      [
        "Can you cut Shorts from an episode?",
        "Yes. We can select moments that make sense on their own, reframe them vertically and add captions. Tell us if you want each Short to point viewers back to the full episode.",
      ],
    ],
    samples: ["travel", "orbit"],
    related: [
      "short-form-video-editing",
      "motion-graphics",
      "podcast-video-editing",
    ],
  },
  "short-form-video-editing": {
    title: "Short-Form Video Editing for Social Channels",
    lead: "Give a long interview, webinar or product demo a second life with self-contained vertical edits for Shorts, TikTok and Reels.",
    focus: "One idea per cut.",
    body: "A good excerpt makes sense even when someone has never seen the original. We listen for questions, surprising answers and practical tips, then restore the context in as few words as possible. Faces, demonstrations and captions are composed together for a phone screen.",
    benefits: [
      "Multiple hooks from one recording",
      "Captions checked against the spoken words",
      "Exports framed for different platform controls",
    ],
    workflow: [
      "Share the source recording and intended channels.",
      "Choose which themes should become standalone clips.",
      "We cut openings, reframe key actions and time captions.",
      "Review the batch on a phone and receive clearly named vertical files.",
    ],
    faq: [
      [
        "Can you make vertical clips from horizontal footage?",
        "Yes, if the important action fits the crop. We can follow a moving speaker, stack two guests or keep a wide demonstration visible above a close-up instead of cutting off useful details.",
      ],
      [
        "How many clips can you get from one recording?",
        "It depends on how many complete ideas the recording contains. Send a transcript or an outline and we’ll identify promising moments. A single clear answer often makes a better clip than several fragments of the same point.",
      ],
      [
        "How do you choose clip length?",
        "We keep enough context for a new viewer to understand the point, then remove repeated setup. If a platform or campaign has a strict time limit, share it before we select the clips.",
      ],
      [
        "Can I get versions with and without captions?",
        "Yes. Request a clean export alongside the captioned version if you plan to add platform-native text or translate the clip later.",
      ],
      [
        "How can I review a batch without mixing up the files?",
        "We can label each clip by topic, platform and version. Use the clip name and timestamp in each note so a change to one opening doesn’t get applied to the whole batch.",
      ],
    ],
    samples: ["surf", "fashion"],
    related: [
      "instagram-reels-editing",
      "tiktok-video-editing",
      "youtube-video-editing",
    ],
  },
  "instagram-reels-editing": {
    title: "Instagram Reels Editing for Brands & Creators",
    lead: "Build a cohesive Instagram feed with Reels that pair deliberate cuts, brand typography and cover frames with your visual identity.",
    focus: "Think beyond the first frame.",
    body: "A Reel may first appear in a profile grid or as a full-screen video. We plan the cover crop alongside the edit, keep product details away from interface overlays and match the movement of each shot to the soundtrack. Text remains readable when a viewer watches on mute.",
    benefits: [
      "Consistent color across a campaign",
      "Grid-conscious covers and text placement",
      "Clean versions for adding music inside Instagram",
    ],
    workflow: [
      "Share your grid, brand guide and product shots.",
      "Agree on the first visual and audio direction.",
      "We time match cuts, grade the footage and style overlays.",
      "Check the cover and full-screen cut before posting.",
    ],
    faq: [
      [
        "Can I add a trending sound inside Instagram?",
        "Yes. Send the track reference and timing. We can deliver a version without embedded music so you can add eligible audio in the app.",
      ],
      [
        "Can you create a series from one shoot?",
        "Group your footage by product, outfit or location. We can give the series a common type style and a distinct opening for each Reel.",
      ],
      [
        "Will my Reel cover still work in the profile grid?",
        "We can design a separate cover with the subject and headline near the center. Send a screenshot of your grid so we can check how the crop sits next to your other posts.",
      ],
      [
        "Can you make a Reel from product photos and short clips?",
        "Yes. Send high-resolution originals and tell us which features to highlight. We can use motion on the stills for detail shots and save the video for moments that show the product in use.",
      ],
      [
        "What changes if I want to promote a Reel as an ad?",
        "Tell us before we choose the music. A sound available for an organic post may not be cleared for advertising. We can prepare an alternate soundtrack and leave room for the ad’s call-to-action button.",
      ],
    ],
    samples: ["fashion", "surf"],
    related: [
      "short-form-video-editing",
      "promotional-video-editing",
      "motion-graphics",
    ],
  },
  "tiktok-video-editing": {
    title: "TikTok Video Editing for Creator-Led Content",
    lead: "Keep the personality of your original take with conversational TikTok edits, quick product demonstrations and natural subtitle timing.",
    focus: "Start in the middle of the action.",
    body: "For a reaction, the first expression matters. For a how-to, the end result may be the best introduction. We test the structure against your audience’s likely question, trim pauses without flattening delivery and make space for TikTok’s caption, comment and sharing controls.",
    benefits: [
      "Alternative opening lines for creative testing",
      "Punch-ins that follow gestures and reactions",
      "Voice-led cuts with room for in-app sounds",
    ],
    workflow: [
      "Send phone clips and the point you want to make.",
      "Choose a direct response, story or demonstration format.",
      "We select takes and time on-screen prompts to the delivery.",
      "Compare openings and approve the final TikTok-ready cut.",
    ],
    faq: [
      [
        "Can you keep a casual phone-shot look?",
        "Yes. We can preserve handheld movement and natural room sound while removing awkward gaps and distracting shifts in volume.",
      ],
      [
        "Can the ending loop back to the start?",
        "When the movement or dialogue allows it, we can match the last beat to the first for a continuous loop.",
      ],
      [
        "Can I test different hooks using the same TikTok?",
        "Yes. We can keep the main demonstration and ending the same, then vary just the first shot or spoken line. That makes it easier to compare how each opening performs.",
      ],
      [
        "How do you keep captions clear of the TikTok interface?",
        "We leave room for the description and controls, then check that text doesn’t cover faces or the action. Flag any stickers or polls you plan to add in the app.",
      ],
      [
        "Should I send the original clips or a saved TikTok?",
        "Send the original phone clips if you have them. An exported post may contain a watermark, music and text that can’t be separated cleanly. A link to the post is useful as a timing reference.",
      ],
    ],
    samples: ["surf", "fashion"],
    related: [
      "instagram-reels-editing",
      "short-form-video-editing",
      "promotional-video-editing",
    ],
  },
  "podcast-video-editing": {
    title: "Podcast Video Editing & Multicam Post-Production",
    lead: "Bring separate host and guest recordings together in a clear, comfortable conversation for your video podcast and audio listeners.",
    focus: "Cut for the listener, not just the speaker.",
    body: "We sync isolated microphones with camera angles, reduce distracting noise and level each speaker. A pause can carry as much meaning as a sentence, so we keep reactions and breaths where they help the conversation. Introductions, chapter breaks and ad reads get distinct cues.",
    benefits: [
      "More even volume between guests",
      "Natural switches between wide and close shots",
      "Consistent episode titles and speaker identification",
    ],
    workflow: [
      "Upload each participant’s original video and audio track.",
      "Mark sensitive passages, ad breaks and pronunciation notes.",
      "We sync, clean dialogue and cut between speakers.",
      "Check names and edits, then receive the agreed video and audio masters.",
    ],
    faq: [
      [
        "What files should I send for a remote podcast?",
        "Send the highest-quality video and microphone track for each person, plus the combined call if available. Label the files by speaker and include a note if anyone disconnected and rejoined.",
      ],
      [
        "Can you fix a guest who sounds quieter than the host?",
        "Separate microphone tracks let us adjust each voice independently. A single mixed recording gives us less control, especially when people talk over each other. A short sample helps us assess what can be improved.",
      ],
      [
        "How do you choose when to switch cameras?",
        "We follow the conversation, keeping a reaction shot when it adds meaning and using a wider angle for quick exchanges. Tell us if you prefer a steady interview style or more frequent cuts.",
      ],
      [
        "Can you remove an off-record section?",
        "Yes. Give us the recording name and start and end times. We’ll check that the passage is removed from the video, audio-only version and any clips included in the project.",
      ],
      [
        "Can I publish the episode as both video and audio?",
        "Yes. Tell us which podcast host and video platform you use. We can prepare separate files and flag moments that rely on a visual, such as a chart that audio listeners won’t see.",
      ],
    ],
    samples: ["studio"],
    related: [
      "youtube-video-editing",
      "short-form-video-editing",
      "motion-graphics",
    ],
  },
  "corporate-video-editing": {
    title: "Corporate Video Editing for Business Teams",
    lead: "Shape interviews, presentations and screen captures into precise company films, internal updates and training videos.",
    focus: "Give every stakeholder a clear review point.",
    body: "We map the message to the audience before polishing a frame. A training module needs visible steps and time to read. An executive update needs a clear through line and supporting evidence. We can separate content approval from graphics review so late wording changes are easier to manage.",
    benefits: [
      "Brand-aligned lower thirds and diagrams",
      "Review checkpoints for factual accuracy",
      "Versions for meetings, intranets and public channels",
    ],
    workflow: [
      "Send approved messaging, brand files and recorded interviews.",
      "Identify the final reviewer and any restricted material.",
      "We create a narrative cut, then finish graphics and audio.",
      "Consolidate stakeholder comments and approve each destination file.",
    ],
    faq: [
      [
        "Can we review the script before graphics are made?",
        "Yes. For interview-led work we can agree on a transcript or rough assembly before the design pass.",
      ],
      [
        "What should we send for a training video?",
        "Include the current process document, clean screen captures and the correct spelling of product and team names.",
      ],
      [
        "How do you handle feedback from several departments?",
        "We suggest naming one person to combine notes and resolve conflicting requests. Subject experts can check facts in the rough cut before brand and legal reviewers check the final wording and graphics.",
      ],
      [
        "Can you hide sensitive information in screen recordings?",
        "Use demo data wherever possible. If something still needs masking, flag the exact screens and timestamps. We can crop or blur those areas and ask your team to check the final export before sharing it.",
      ],
      [
        "Can we make an external version of an internal presentation?",
        "Yes. Identify which slides, names and figures are approved for public use. We can build a separate cut with a new introduction and remove internal references that won’t make sense to an outside audience.",
      ],
    ],
    samples: ["city", "studio"],
    related: [
      "motion-graphics",
      "promotional-video-editing",
      "podcast-video-editing",
    ],
  },
  "promotional-video-editing": {
    title: "Promotional Video Editing for Products & Campaigns",
    lead: "Turn product footage and campaign assets into launch teasers, brand films and paid social edits with a clear next step.",
    focus: "Show the reason to care.",
    body: "We select shots that demonstrate a benefit before introducing the call to action. For a product launch that might mean cutting from a frustrating task to the feature that simplifies it. We coordinate pack shots, type, music and end cards across every version of the campaign.",
    benefits: [
      "Different openings for different audiences",
      "Product details held long enough to register",
      "Matched landscape, square and portrait deliverables",
    ],
    workflow: [
      "Share the campaign objective and approved product claims.",
      "Map the hook, proof and action to each placement.",
      "We combine demos, copy, sound design and branding.",
      "Review the end card and sign off on each aspect ratio.",
    ],
    faq: [
      [
        "Can you make shorter cutdowns of a brand film?",
        "Yes. Send the master and the original assets where possible, plus the placement lengths and mandatory copy.",
      ],
      [
        "What music can we use in paid ads?",
        "Supply a track cleared for the intended media, territories and usage period, or discuss licensing needs before the cut.",
      ],
      [
        "Do you need the final campaign copy before editing?",
        "We can plan the sequence from a draft. Before finishing graphics, we’ll need approved product claims, required disclaimers and the exact action you want the viewer to take.",
      ],
      [
        "Can the same ad work in landscape, square and vertical formats?",
        "Often, yes. We adjust the framing, text size and placement for each screen. If a product demonstration is too wide for a vertical crop, we can split it into close-ups or use a different shot.",
      ],
      [
        "How can we update a campaign after launch?",
        "Tell us which details are likely to change, such as dates, product names or end cards. We can plan those elements as separate graphics and agree on the files you’ll need for future updates.",
      ],
    ],
    samples: ["car", "fashion"],
    related: [
      "corporate-video-editing",
      "motion-graphics",
      "instagram-reels-editing",
    ],
  },
  "wedding-video-editing": {
    title: "Wedding Video Editing for Couples & Filmmakers",
    lead: "Preserve the voices, atmosphere and small details of a wedding day in a personal highlight film or a longer ceremony edit.",
    focus: "Let the vows carry the story.",
    body: "We organise footage by event and sync camera angles to the clearest ceremony and speech recordings. A line from a toast can connect preparations to the first dance. For longer documentary edits, we favour continuity and keep the traditions and family moments you identify intact.",
    benefits: [
      "A narrative built from real voices",
      "Matched color between cameras and venues",
      "Separate highlights and long-form ceremonies when requested",
    ],
    workflow: [
      "Label the events and share all cameras and audio recorders.",
      "Tell us about important guests, rituals and music preferences.",
      "We sync the day, shape the highlights and balance sound.",
      "Confirm names and key moments before receiving your film.",
    ],
    faq: [
      [
        "Can you match a wedding studio’s house style?",
        "Share a previous film you have permission to use as a reference and outline your usual approach to color, music and pacing.",
      ],
      [
        "Can the speeches be kept in full?",
        "Yes. Identify which speeches should be delivered separately and whether introductions and audience reactions should stay.",
      ],
      [
        "Can you combine professional footage with guests’ phone videos?",
        "Yes. Send original files where possible and identify the moments you want included. We’ll check how the phone clips look alongside the main cameras and discuss any obvious differences in quality.",
      ],
      [
        "What if our wedding spans several days or traditions?",
        "Label folders by day and event. A running order, names of key family members and a short explanation of important rituals help us preserve the right sequence and give each moment enough time.",
      ],
      [
        "Can we use our first dance song in the highlights?",
        "Tell us the song and where you plan to share the film. Using a recording in an edited video may require permissions beyond playing it at the venue. If needed, we can discuss a licensed alternative with a similar feel.",
      ],
    ],
    samples: ["wedding"],
    related: [
      "short-form-video-editing",
      "instagram-reels-editing",
      "motion-graphics",
    ],
  },
  "motion-graphics": {
    title: "Motion Graphics & Animation for Video",
    lead: "Make a complex idea easier to follow with animated titles, interface callouts, data graphics and custom brand motion.",
    focus: "Design the still frame before it moves.",
    body: "A style frame lets you check type, color and information hierarchy early. Once approved, we design the movement around your narration. We can draw attention to a single control in a screen recording or build a complete title sequence that sets the tone for a series.",
    benefits: [
      "Intentional motion timed to narration",
      "Visual consistency with your existing brand kit",
      "Overlay exports with transparency when needed",
    ],
    workflow: [
      "Share vector artwork, fonts, copy and voiceover timing.",
      "Review a storyboard or style frame at the intended size.",
      "We animate transitions and composite them into the edit.",
      "Check readability and receive rendered sequences or overlays.",
    ],
    faq: [
      [
        "What file do you need to animate my logo?",
        "A layered vector file, such as SVG or Adobe Illustrator artwork, gives us the most control. If you only have a PNG, send the largest transparent version so we can check which movements will work.",
      ],
      [
        "Can I see the design before you animate it?",
        "Yes. We can share a still showing the type, colors and layout over your footage. That’s the best time to change the visual direction before we time the movement.",
      ],
      [
        "Can my editor use the graphics over different footage?",
        "Yes. Tell us the editing software, resolution and frame rate. We can agree on a format with a transparent background so your editor can place the animation over new video.",
      ],
      [
        "Do you need the final voiceover to start?",
        "A draft script is enough to plan the sequence. For precise timing, send the approved recording before animation begins, especially when labels or diagrams need to appear on specific words.",
      ],
      [
        "Can you animate charts from our data?",
        "Yes. Send the approved figures, units, source labels and the comparison viewers should notice. We’ll check the still chart with you before adding motion so the animation preserves the scale and meaning.",
      ],
    ],
    samples: ["orbit", "city"],
    related: [
      "youtube-video-editing",
      "promotional-video-editing",
      "corporate-video-editing",
    ],
  },
};
export const servicePages = services.map((item) => ({
  ...item,
  ...details[item.slug],
}));
