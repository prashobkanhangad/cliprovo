export type Questions = readonly (readonly [
  question: string,
  answer: string,
])[];

export const homeFAQs: Questions = [
  [
    "What do I need to get started?",
    "Tell us who the video is for, where you’ll publish it and when you need it. A rough estimate of your footage length and a link to a video you like are helpful. You don’t need to upload your footage to enquire.",
  ],
  [
    "How long will my edit take?",
    "A short clip from a single take usually needs less time than a highlight reel drawn from hours of interviews. Share your deadline, source footage length and any graphics you need. We’ll confirm dates for the first cut and final delivery before editing starts.",
  ],
  [
    "How do I send large video files?",
    "Once we agree on the brief, we’ll arrange a shared folder or file transfer. Upload the original camera and audio files rather than copies sent through a messaging app, which can reduce quality. Keep a backup until you’ve checked the final video.",
  ],
  [
    "Can you match the style of my existing videos?",
    "Yes. Send a recent video and point out two or three moments that feel right for your audience. A note like “keep the pauses in the interviews, but make the intro faster” helps us make specific editing decisions.",
  ],
  [
    "How do revisions work?",
    "We agree on review rounds before we start. You’ll see a draft and can leave notes against specific moments, such as “at 01:12, show the product instead of the speaker.” If the brief changes, we’ll discuss the impact on delivery first.",
  ],
  [
    "Can we work together from another country?",
    "Yes. We work remotely with clients in the US, UK, Canada, Australia and elsewhere. Tell us your time zone and who needs to approve the edit. We can handle reviews in writing so everyone can respond during their own working day.",
  ],
];

export const servicesFAQs: Questions = [
  [
    "Which editing service should I choose?",
    "Start with the main video you need. For example, choose podcast editing for a full conversation, or short-form editing if you only want clips from it. If you need both, select “Multiple services / Not sure yet” and list the formats in your brief.",
  ],
  [
    "Can one recording become several different videos?",
    "Yes. A product demo could become a full walkthrough, a vertical teaser and a short sales clip. Tell us where each version will appear so we can plan the opening, framing and ending for each audience.",
  ],
  [
    "Can you finish a video I’ve already started?",
    "Send a preview and tell us which editing software and version you used. We’ll check whether we can work from your project file or need the original footage and a reference export.",
  ],
  [
    "Do I need to supply music, graphics and captions?",
    "No. Let us know what you already have and what you’d like us to create or source. If you have a specific track or font in mind, include its usage terms so we can check it suits the intended release.",
  ],
  [
    "Can I request editable project files as well as the finished video?",
    "Ask before editing begins. We’ll confirm the software version, which source files can be included and whether any licensed fonts, plugins or music need to be obtained separately.",
  ],
];

export const aboutFAQs: Questions = [
  [
    "Does cliprovo film videos or edit footage I provide?",
    "We focus on post-production. You or your production team record the footage, and we shape it into a finished video. If you haven’t filmed yet, we can discuss which shots and audio tracks will help the edit.",
  ],
  [
    "Can you work alongside our in-house team?",
    "Yes. We can take on a specific part of an edit, such as assembling interviews or preparing social versions. Share your file naming rules, brand guide and handoff requirements so our work fits your process.",
  ],
  [
    "How do you keep a recurring series consistent?",
    "We use an approved episode as a reference for pacing, voice levels, titles and transitions. After the first review, we record recurring preferences so you don’t have to explain them for every episode.",
  ],
  [
    "What if our project is confidential?",
    "Describe the project without sharing sensitive files. Tell us about any confidentiality agreement, access restrictions or deletion requirements first so we can confirm how to handle the footage before you transfer it.",
  ],
];

export const portfolioFAQs: Questions = [
  [
    "Are the videos marked “Sample” client projects?",
    "No. Those clips are concept edits that demonstrate choices like pacing, framing and title design. They aren’t client commissions or examples of campaign results.",
  ],
  [
    "How can I refer to a particular edit in my brief?",
    "Include the sample title and timestamp in your project description. For example, “I like the opening title in Orbit, but I’d prefer a slower reveal.” You can also add a link to an external reference.",
  ],
  [
    "What if I like parts of two different samples?",
    "Tell us which elements you’d combine, such as the camera movement in one clip and the typography in another. We’ll explain which effects we can create in the edit and which depend on how your footage was filmed.",
  ],
  [
    "Can you edit something that isn’t in the portfolio?",
    "Send a short description of the format, intended audience and material you have. A reference from your industry can help us assess the fit even if there’s no similar example here.",
  ],
];

export const contactFAQs: Questions = [
  [
    "What happens after I submit my enquiry?",
    "The confirmation screen shows your enquiry reference. Keep it for follow-ups. We’ll review your brief and email you to clarify any details and discuss next steps. Sending the form doesn’t book an editing slot.",
  ],
  [
    "Can I enquire before I have a final script or deadline?",
    "Yes. Describe your idea and what you’ve recorded so far. Leave the optional date and duration blank if you’re unsure. If you have a target launch week, mention it in the description.",
  ],
  [
    "Should I include a link to private footage?",
    "No. Use the reference field for a public example of the style you want. Please leave out passwords, private download links and confidential footage. We’ll arrange file access separately.",
  ],
  [
    "How do I change something in a brief I’ve sent?",
    "Reply to the acknowledgement email or contact us directly with your enquiry reference and the change. You don’t need to fill in the form again.",
  ],
];

export const marketFAQs = {
  US: [
    [
      "Can you coordinate reviews across US time zones?",
      "Yes. Tell us where your reviewers are based and give the deadline with a time zone, such as 3 pm ET. We’ll schedule the first cut so a team on the West Coast has time to respond before an East Coast launch.",
    ],
    [
      "Can you prepare both a US and an international version?",
      "Yes. Flag regional differences in product names, dates, measurements and calls to action. We can keep the main edit consistent while changing graphics, captions and end cards for each market.",
    ],
    [
      "What should I send for a sponsored video in the US?",
      "Include the approved sponsor wording, disclosure text, placement instructions and any review deadlines. We’ll build those into the cut and leave time for your brand or legal team to check the result.",
    ],
    [
      "Can you deliver closed captions for a US training platform?",
      "Send the platform’s caption requirements and a list of names or technical terms. We’ll confirm the file format, such as SRT or WebVTT, and whether you also need a version with captions visible at all times.",
    ],
  ],
  GB: [
    [
      "Can we arrange sign-off during UK business hours?",
      "Yes. Let us know when your reviewers are available and the date you need the approved film. We’ll agree a review window in UK local time, including any change between GMT and BST.",
    ],
    [
      "Can you combine 25 fps event footage with phone recordings?",
      "Usually, yes. Send the original clips rather than a converted copy. We’ll check for uneven motion and sound drift, then confirm the best frame rate for the finished film.",
    ],
    [
      "Will subtitles follow our British English house style?",
      "Yes. Send a recent example or your style guide, along with the spelling of names, organisations and places. We’ll use it when checking subtitles, on-screen titles and dates.",
    ],
    [
      "What do you need for a UK conference screening?",
      "Ask the venue for the screen dimensions, playback format and audio requirements. Tell us the rehearsal date as well as the event date so we can plan time for your team to test the file on site.",
    ],
  ],
} satisfies Record<string, Questions>;

export const blogFAQs: Questions = [
  [
    "Which guide should I start with for my first project?",
    "Start with the guide to choosing a video editing service. Then use the project requirements guide to list your footage, delivery formats and review dates before contacting an editor.",
  ],
  [
    "How can I turn a guide into an editing brief?",
    "Write down the audience, the one idea they should remember and where the video will appear. Add a reference with a timestamp, a list of available recordings and the date you need the final files.",
  ],
  [
    "Can I ask about a technique mentioned in an article?",
    "Yes. Include the article title and the technique in your enquiry. Describe the footage you have so we can explain how that approach would work for your video.",
  ],
];
