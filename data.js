// =====================================================================
//  PhD PROGRESS PAGE — CONTENT FILE
//  Source: claude/daily-log.md (Ganesh's own work only; no guide remarks).
//  Reading list = only articles recorded as read in the daily log.
//  Add a new log entry at the TOP of the "LOG" list each day.
// =====================================================================

const SITE = {
  name: "Ganesh Balasubramanian",
  programme: "PhD Research Scholar, OB & HRM — IIM Tiruchirappalli",
  title: "Thesis progress log",
  workingTopic:
    "Beyond the absence of wrongdoing: What enables ethical workplace behaviour?",
  contact: "ganesh.ed2405010@iimtrichy.ac.in",

  currentStage: "Preparing the dissertation proposal (pre-proposal seminar completed on 21 December 2026)",
  nextMilestone: "Dissertation proposal presentation before 23 March 2027",
  focusThisWeek: [
    "Checking ethics clearance and consent for interviews; drafting the CXO outreach message",
    "Reading: Kish-Gephart et al. (2010), Rudolph et al. (2021), Aquino & Reed (2002), Hannah, Avolio & May (2011)",
    "Pilot interview (28 December)"
  ]
};

// ---------------------------------------------------------------------
//  GUIDE COMMENTS — Google Form (IIM Trichy accounts only) feeding a
//  published sheet tab ("Public": timestamp, date, name, takeaway, comment).
// ---------------------------------------------------------------------
const COMMENTS = {
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSf1akEo_yOVd0OTKbpx2Bp9Kp6V2djM0ZhAa0U4KkLph3rRuA/viewform",
  dateField: "entry.1572104462",
  csvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSnKCrw06siqsvoVloQo1ebDDeUnQJ3ckcpBb-Wl3PdjUTxfb-yOpDqp9gSgT3-j0M2hOOgrJiEFj8p/pub?gid=1632644063&single=true&output=csv"
};

// ---------------------------------------------------------------------
//  PLAN — day-by-day plan (about an hour a day)
// ---------------------------------------------------------------------
const PLAN = {
  intro: "About an hour a day, with literature, interviews and annual-report (MD&A) analysis running in parallel, working towards a meeting with the DAC in the first week of February 2027 (exact date to be agreed; the pack goes out on 28 January), then the dissertation proposal (before 23 March 2027). Reading days cover two papers each (targeted reading). Interview days depend on interviewees' availability and on ethics clearance; if a slot moves, swap it with the nearest reading day. Sundays are kept free to catch up.",
  days: [
    { day: "Thu 24 Dec", stream: "Admin", task: "Email the research office about ethics clearance and informed consent for interviews. Ask one known contact for a pilot interview on 28 Dec. Draft a short outreach message for CXOs (framed around how organisations prepare and develop people, without the word \"ethics\")." },
    { day: "Fri 25 Dec", stream: "Reading", task: "(1) Kish-Gephart, Harrison & Treviño (2010), JAP: re-read for the apples/barrels/cases framing and how the unethical outcome is defined; (2) Rudolph, Rauvola, Costanza & Zacher (2021), Journal of Business and Psychology: critique of generational categories." },
    { day: "Sat 26 Dec", stream: "Reading", task: "(1) Aquino & Reed (2002), JPSP: moral identity (original source of my definition; the measure; internalisation and symbolisation); (2) Hannah, Avolio & May (2011), AMR: re-check the moral conation definitions and page numbers, and whether they propose a moral identity → conation link." },
    { day: "Sun 27 Dec", stream: "Buffer", task: "Catch up on anything pending. Draft the consent form." },
    { day: "Mon 28 Dec", stream: "Interviews", task: "Pilot interview with a known contact (notes only unless clearance and consent are in place); note the timing, and which questions and scenario worked." },
    { day: "Tue 29 Dec", stream: "Interviews", task: "Revise the interview guide from the pilot; send outreach to 8–10 CXOs (alumni network and Prof. Abhishek's contacts)." },
    { day: "Wed 30 Dec", stream: "MD&A", task: "Draft the coding frame: terms used; ethics framed as task, culture or compliance; proactive vs reactive; training and orientation. Choose two companies and the two years to compare." },
    { day: "Thu 31 Dec", stream: "Reading", task: "(1) Aquino, Freeman, Reed, Lim & Felps (2009), JPSP: moral identity and situations; (2) Treviño, Weaver & Reynolds (2006), JOM: behavioural ethics review (check the p. 952 wording; how unethical behaviour is defined)." },
    { day: "Fri 1 Jan", stream: "Reading", task: "(1) Sumanth, Hannah, Herbst & Thompson (2024), JBE: ethical leadership and moral potency (check the Bandura line on p. 654); (2) Gok et al. (2023), JOB: ethical climate, moral potency and ethically focused proactive behaviour." },
    { day: "Sat 2 Jan", stream: "Reading", task: "(1) Victor & Cullen (1988), ASQ: ethical climate (original source); (2) Kuenzi, Mayer & Greenbaum (2020), Personnel Psychology: ethical leadership, ethical climate and unethical behaviour. Note for both: how climate relates to situational strength." },
    { day: "Sun 3 Jan", stream: "Buffer", task: "Catch up on anything pending." },
    { day: "Mon 4 Jan", stream: "MD&A", task: "Company 1: code the MD&A section and chairman's message for both years." },
    { day: "Tue 5 Jan", stream: "Reading", task: "(1) Newman, Le, North-Samardzic & Cohen (2020), JBE: moral disengagement at work; (2) Weiss & Cropanzano (1996), Research in Organizational Behavior: affective events theory (targeted reading)." },
    { day: "Wed 6 Jan", stream: "MD&A", task: "Company 2: code the MD&A section and chairman's message for both years." },
    { day: "Thu 7 Jan", stream: "Reading", task: "(1) Brown, Treviño & Harrison (2005), OBHDP: ethical leadership (original definition); (2) Salancik & Pfeffer (1978), ASQ: social information processing." },
    { day: "Fri 8 Jan", stream: "Literature search", task: "Follow up interview outreach and confirm slots (15 min). Search for evidence that ethical behaviour is treated as \"soft\" rather than as part of the task." },
    { day: "Sat 9 Jan", stream: "Reading", task: "(1) Frey & Jegen (2001), Journal of Economic Surveys: motivation crowding theory (for the crowding-out framing); (2) Giurge, van Dijke, Zheng & De Cremer, The Leadership Quarterly: power and moral reasoning (year to confirm)." },
    { day: "Sun 10 Jan", stream: "Buffer", task: "Catch up on anything pending." },
    { day: "Mon 11 Jan", stream: "Interviews", task: "CXO interview 1 (only once clearance is confirmed)." },
    { day: "Tue 12 Jan", stream: "Interviews", task: "Transcribe and code interview 1." },
    { day: "Wed 13 Jan", stream: "Reading", task: "(1) Bennett, Galperin, Wang & Shukla (2024), Annual Review of OP&OB: constructive and destructive norm-violating behaviour; (2) Dalal (2005), JAP: OCB and CWB meta-analysis (boundaries with adjacent constructs)." },
    { day: "Thu 14 Jan", stream: "Interviews", task: "CXO interview 2." },
    { day: "Fri 15 Jan", stream: "Interviews", task: "Transcribe and code interview 2." },
    { day: "Sat 16 Jan", stream: "Reading", task: "(1) Aguinis & Bradley (2014), ORM: experimental vignette studies; (2) Venkatesh, Brown & Bala (2013), MIS Quarterly: mixed-methods guidelines (to weigh a survey against an experiment)." },
    { day: "Sun 17 Jan", stream: "Buffer", task: "Catch up on anything pending." },
    { day: "Mon 18 Jan", stream: "Interviews", task: "CXO interview 3." },
    { day: "Tue 19 Jan", stream: "Interviews", task: "Transcribe and code interview 3." },
    { day: "Wed 20 Jan", stream: "MD&A", task: "One-page findings note from the annual-report analysis." },
    { day: "Thu 21 Jan", stream: "Interviews", task: "One-page note on themes across the interviews." },
    { day: "Fri 22 Jan", stream: "Literature search", task: "(a) Felt power or authority and moral courage, voice or proactive ethical behaviour; (b) existing constructs that combine moral identity and power. A/A* journals only." },
    { day: "Sat 23 Jan", stream: "Measures", task: "Check existing validated measures of ethical workplace behaviour: Al Halbusi, Ruiz-Palomino & Williams (2023), Journal of Business Research (items and definition), plus a targeted search. Does any measure capture routine ethical workplace behaviour as defined?" },
    { day: "Sun 24 Jan", stream: "Buffer", task: "Catch up on anything pending." },
    { day: "Mon 25 Jan", stream: "Writing", task: "Define unethical behaviour, consistent with the society-anchored minimum; a one-page glossary of terms (\"concepts\", not \"variables\"; one term for the negative side). Verification (20 min): Mitchell et al. (2020) issue pages; Retraction Watch check of Gino-authored citations; Kaptein's (2008) stated reason for studying unethical behaviour." },
    { day: "Tue 26 Jan", stream: "Model", task: "Revised model v1: concepts, mechanisms on the arrows, and the papers supporting or challenging each link. Show where Prof. Abhishek's sketch (four levels → moral conation → ethical workplace behaviour, moral identity moderating) and Path 1 agree and differ." },
    { day: "Wed 27 Jan", stream: "DAC pack", task: "Draft the pack: what changed since the seminar; model v1; early interview and annual-report findings; decisions needed from the DAC." },
    { day: "Thu 28 Jan", stream: "DAC pack", task: "Finalise and send the pack to the DAC." },
    { day: "Fri 29 Jan", stream: "Interviews", task: "CXO interview 4 (placeholder; if no fourth interviewee is confirmed, a reading day for Mackey et al., 2021, JOM)." },
    { day: "Sat 30 Jan", stream: "Interviews", task: "Transcribe and code interview 4; a short note to share orally at the meeting." },
    { day: "Sun 31 Jan", stream: "Buffer", task: "Catch up on anything pending." },
    { day: "Mon 1 Feb", stream: "DAC meeting", task: "Prepare talking points for the meeting; re-read the pack." },
    { day: "Tue 2 – Fri 5 Feb", stream: "DAC meeting", task: "Meeting with the DAC (exact date to be agreed); record the feedback the same day." }
  ],
  decisions: [
    "Scope: routine ethical workplace behaviour as the primary focus, with extraordinary behaviour kept as a concept",
    "Design for the final study: a three-phase survey, or a survey experiment with video vignettes; and what to state in the proposal",
    "A possible new construct combining moral identity and felt power (and possibly \"way power\"), and whether to rename the central construct",
    "Felt power on the moral conation route; situational strength versus ethical climate",
    "Whether the comparison is by generation or by career stage",
    "The four-level framework for chapter 1 and how it fits the individual-level focus",
    "Whether \"ethics as soft, not task\" can be the deeper assumption, given the evidence found"
  ],
  after: [
    "Apply the DAC's decisions; complete the remaining interviews (3–7 in all)",
    "Further reading: Perkins, Podsakoff & Welsh (2024); Haslam, Alvesson & Reicher (2024); Molina-Azorín et al. (2017); Kouchaki & Smith (2025); Morrison (2014); Mo et al. (2023); Gill (2026); Johns (2006); Hobfoll et al. (2018); Kundro et al. (2024), Babri et al. (2021) and Sekerka et al. (2014) in full",
    "Neighbouring constructs and originals: Mackey et al. (2021); Veetikazhi et al. (2022); Bhattacharya et al. (2022); Bennett & Robinson (2000); Brief & Motowidlo (1986)",
    "Evidence on fatigue, sleep and unethical conduct (Mr. Rohit's point), and the current status of ego depletion",
    "Methods papers once the design is set: Podsakoff et al. (2003); Aguinis et al. (2017); Ployhart & Vandenberg (2010); Spector (2019)",
    "Writing: chapter 1 (literature review and model), methodology, proposal deck, mock presentations"
  ]
};

// ---------------------------------------------------------------------
//  DAILY LOG — newest first. Date format: "YYYY-MM-DD".
//  Fields: headline, did, takeaways, decided, next, blockers (all lists)
// ---------------------------------------------------------------------
const LOG = [
  {
    date: "2026-12-23",
    headline: "DAC Chair's feedback; scope narrowed to routine behaviour; CXO interview guide drafted",
    did: [
      "Discussed the seminar and next steps with Prof. Abhishek Kumar Totawar (DAC Chair) on a call, and recorded his feedback (below)",
      "Set the order for working through all the DAC's feedback: (1) scope; (2) interview guide and CXO outreach; (3) annual-report analysis; (4) evidence for the \"ethics is soft, not task\" assumption; (5) language fixes; (6) larger model questions after the first interviews",
      "Worked through item 1 (scope) and started item 2: drafted the CXO interview guide, with function-specific versions of the scenario (general, marketing, finance, sales, operations/manufacturing, technology/IT, procurement/supply chain)",
      "Shared the CXO interview guide (draft v1) for my guides — link below and in the Documents tab"
    ],
    feedback: [
      { from: "Prof. Abhishek Kumar Totawar (call, and notes from the seminar)", points: [
          "According to Prof. Papri Nath, the seminar went very well compared with the CQE presentation.",
          "Scope is limited to the ethical part: training in other behaviours (soft skills in general) is out of scope.",
          "Check Mr. Rohit's points against the literature — e.g. how many organisations actually do ethics orientation, and what sources such as the Personnel Psychology paper cited in my seminar say about training and orientation.",
          "One possible reading: organisations bring in reinforcement as a reaction, after finding unethical behaviour — which would suggest that reacting costs more than acting proactively.",
          "A possible contribution: the commonsense view (cf. Blake & Mouton; situational leadership) treats ethical behaviour as \"soft\" — on the relationship side, not the task side. One of the biggest contributions could be to overturn that assumption: ethical behaviour contributes directly to the task, and indirectly to everything else, culture included.",
          "Establish the need for the study in a way similar to analyses of how often CEOs mention culture in earnings calls over time (e.g. a Gartner report).",
          "Practitioner interviews to establish the need: talk to 5–7 people (3–4 also acceptable), with Mr. Rohit's conversation as the baseline; business leaders at CXO level, not HR (document why HR is excluded); semi-structured, opening with how training, induction or orientation has evolved over the last 10–15 years; bring in ethics late through subtle probes using proxy terms such as fairness; use scenario-based questions. He offered to help identify interviewees.",
          "Secondary data: analyse two or three published documents — the Management Discussion and Analysis sections of annual reports, chairman's messages, CEO earnings-call speeches.",
          "Finalise the model by combining the interviews, the secondary-data analysis and the literature.",
          "Theory: latching on to a grand theory such as Bandura's social cognitive / moral agency perspective is good; Bandura also wrote on the agentic perspective and moral disengagement.",
          "Even without felt power there are too many variables in the model; felt power is not yet placed anywhere.",
          "Chapter 1 could be a detailed literature review (not a systematic review) ending in a theoretical model with four levels of antecedents of ethical workplace behaviour — societal/cultural; organisational (including leadership and psychological safety); team; individual — with moral identity or moral conation as intermediary variables, mapping how many researchers have studied each (\"bad apples\" and \"bad barrels\").",
          "Characteristics of the moral issue are a situational variable across all levels — stable vs crisis, highly structured vs low-structure organisations — i.e. situational strength.",
          "Values can be put on hold in a role or situation (e.g. \"unyielding integrity\" as a value claim); moral disengagement explains how people \"put a brake\" on their values.",
          "Illustrations of terminal and instrumental values (Rokeach) and of utilitarian justification.",
          "Focus on routine situations, not crises, since behaviour in a crisis is hard to measure; the theorising would be that people who show a strong moral identity in routine times are likely to behave the same way in a crisis.",
          "Implication: be proactive, not knee-jerk — train and orient at staggered intervals to a plan, rather than as a checkbox or only after a need is seen.",
          "\"Ethical workplace behaviour\" sounds mundane; the thesis needs a compelling term for its central construct, linked to the existing literature.",
          "A possible new construct combining moral identity and felt power (and possibly a third element such as \"way power\" — the ability to construct pathways and foresee consequences — or \"unyielding\"), as a leadership archetype (\"ethical leadership potential\"), built step by step; moral identity is non-negotiable.",
          "Design: the final study could be an experiment or quasi-experiment combining survey and video vignettes with executive-education participants — pre-measure, an animated story, a short training or orientation, post-measure, a decision, and a follow-up on reasons about 15 days later — possibly also as a short online, gamified version, allowing analysis by gender and generation. For the dissertation proposal, the methodology can simply say \"survey\".",
          "Anticipated question — how close are stated choices to real behaviour? His answer: identity formation; if a person has built the decision into their identity, it depends on the person, not the situation.",
          "Seminar notes (model sketch): four levels of context → moral conation (courage, efficacy, ownership) → ethical workplace behaviour, with moral identity moderating the context → moral conation link; also noted the \"crowding-out effect of rules and constraints\" as a possible framing."
        ] }
    ],
    takeaways: [
      "Routine ethical behaviour is common at work, so it carries more practical implications; that is why I am making it the primary focus.",
      "The CXO interviews are a study before the proposal, to build a strong rationale for the dissertation and support the model; they are exploratory practitioner input alongside the literature, not proof of the model. To avoid steering answers, the conversation does not raise ethics or the model's concepts directly; ethical behaviour is probed subtly at the end."
    ],
    questions: [
      "Should the final study be a survey or a survey experiment with video vignettes, and what should the proposal state?",
      "Should I develop a new composite construct (moral identity and felt power, possibly with a third element), and rename the central construct?",
      "Is there A/A* evidence that ethical behaviour is commonly treated as \"soft\" rather than part of the task?",
      "How does a four-level chapter 1 framework fit my individual-level focus?"
    ],
    decided: [
      "Scope (tentative): routine ethical workplace behaviour becomes the primary focus. Extraordinary ethical behaviour is not dropped: it stays in the definition and construct boundaries, and is taken further if evidence for it emerges in the practitioner conversations or the literature",
      "CXO interviews (tentative): a pre-proposal study, separate from the later qualitative phase, to build the rationale for the dissertation proposal; ethics is probed subtly at the end. The small qualitative check of the model moves to after the proposal is approved",
      "Interview structure (tentative): combine the evolution of induction and orientation (Prof. Abhishek's opener) with recalled situations; accept accounts about others and about the interviewee, as they are comfortable",
      "I will keep working on the DAC's feedback a little every day"
    ],
    next: [
      "Pilot the interview guide with one person, then approach CXOs from my alumni network (Prof. Abhishek to help identify interviewees)",
      "Check the institute's requirements for research-ethics clearance and informed consent before the first recorded interview",
      "Plan the analysis of annual reports (MD&A sections, chairman's messages), starting with two or three documents"
    ],
    links: [
      { label: "CXO Interview Guide (draft v1)", url: "https://docs.google.com/document/d/1n1AvTxsm7i5w-xiKwGxOuuRlAIQ5qTuT/edit?usp=sharing" }
    ],
    blockers: []
  },
  {
    date: "2026-12-21",
    headline: "Pre-proposal seminar held; DAC feedback recorded",
    did: [
      "Presented the pre-proposal seminar to the DAC and the wider PhD research community; the full deck with the committee took about an hour",
      "Held a separate call (about 30 minutes) with Mr. Rohit Agrawal, walking him through the problem, research questions and tentative model",
      "Recorded the DAC's feedback from the seminar and the call (below)"
    ],
    feedback: [
      { from: "Prof. Mukundhan K V (seminar)", points: [
          "The differences between ethical workplace behaviour and its neighbouring constructs need to be clearer.",
          "Do not use the word \"variables\" before the theory is clarified; until then, call them \"concepts\"."
        ] },
      { from: "Prof. Papri Nath (seminar)", points: [
          "How unethical behaviour is defined also matters.",
          "Use language consistently: \"wrongdoing\", \"unethical behaviour\" and similar terms are currently used interchangeably.",
          "Can felt power act as a moderator on the moral conation route as well?",
          "Situational strength will be related to ethical climate; explore that relationship."
        ] },
      { from: "Mr. Rohit Agrawal (call; practitioner perspective)", points: [
          "From \"don'ts\" to \"desirable\": prescribed ethical behaviour mostly consists of don'ts, applied after the act. A small, broad framework (three or four items) of desirable behaviour, aligned with what the organisation wants to achieve — vision, mission, sustainability, customers and stakeholders — would keep people's orientation the same even when their actions differ. Too many prescriptive rules miss other behaviours. \"Acceptable\" is a subset of \"desirable\".",
          "Prevention before the outcome (by analogy with preventive and condition-based maintenance): identify desirable and undesirable outcomes, the behaviour patterns that lead to them and the earlier patterns before those, and intervene early through counselling, job rotation or training rather than penalties. Captured periodically, such signals would surface high performers as well as help those at the bottom.",
          "A single lapse need not end a career: young people may act on impulse or without knowing alternatives. On a first complaint, change the person rather than remove them; removal follows only if a second trigger occurs.",
          "Context — work culture and work demands: the type of work, hours and rest matter (e.g. a driver on 16–18-hour duty). Justice alone is not enough; fatigue makes people vulnerable to react to a single trigger. Is the organisation sensitive enough to design work and schedules around this?",
          "Moral identity is abstract and understood differently by different people. Where does organisational orientation come in — has the organisation set out what is desirable for each type of worker, at a behavioural and not only a technical level?",
          "Induction and reinforcement: the behavioural component of induction has been squeezed over the years. Reinforce it repeatedly (at six months, one year, three years) through training, stories, role-plays and events, linking the organisation's requirements to the individual's.",
          "Expected critique: why should an organisation concern itself with an employee's moral identity when it needs only their behaviour at work? Work and personal life are not fully separate, so an intervention can be presented as good for the person, not as compulsion.",
          "The end use: what will work in practice — a framework or prescription that the research could yield."
        ] }
    ],
    takeaways: [
      "In the call with Mr. Rohit, I linked his points on \"don'ts\" versus desirable behaviour and on prevention to the challenges in my deck and to my research questions, and his point on work demands to the context and boundary conditions (leadership, ethical climate, justice perceptions). The early-intervention idea is not in my model yet; I will consider incorporating it."
    ],
    questions: [
      "How should unethical behaviour be defined, and should it share the anchor of the ethical workplace behaviour minimum?",
      "Does felt power amplify only the moral identity route, or the moral conation route too?",
      "Are situational strength and ethical climate distinct, or part of the same family of constructs?",
      "Whether and how the practice-oriented points (a framework of desirable behaviour, early intervention, work demands) enter the thesis — as implications, as interview themes in the first phase, or as context."
    ],
    decided: [
      "No decisions changed today; all the DAC's feedback (20 and 21 December) will be reviewed against my decisions one item at a time"
    ],
    next: [
      "Review all the DAC's feedback from 20 and 21 December against my decisions, one item at a time",
      "Possible second short call with Mr. Rohit"
    ],
    blockers: [
      "Prof. Abhishek's feedback on the seminar"
    ]
  },
  {
    date: "2026-12-20",
    headline: "Final deck for the pre-proposal seminar; DAC feedback recorded",
    did: [
      "Confirmed the seminar date with the DAC: Monday 21 December 2026, after 11 am",
      "Held run-throughs of the seminar with my DAC members — Prof. Papri Nath, Prof. Mukundhan K V and Prof. Abhishek Kumar Totawar — and recorded their feedback (below)",
      "Rebuilt the deck as a stand-alone storyline for the wider PhD research community: problematization → research questions → variables under consideration → possible mechanisms → potential theoretical backing → research approach → request for feedback",
      "Added a slide on why a precise working definition of ethical workplace behaviour is needed (Mitchell, Reynolds & Treviño, 2020), and set out how my working definition builds on existing definitions (Treviño, Weaver & Reynolds, 2006; Kaptein, 2008; Treviño et al., 2014)",
      "Strengthened the evidence that the assumption is held over time, from 2008 to 2024 (Kaptein, 2008; Kish-Gephart et al., 2010; Sekerka, Comer & Godwin, 2014; Mitchell et al., 2020; Sumanth et al., 2024)",
      "Paired the two 1999 challenges with recent evidence: Kundro, Croitoru & Helgason (2024) with Tenbrunsel & Messick (1999), and Babri, Davidson & Helin (2021) with Weaver & Treviño (1999)",
      "Added two slides on possible mechanisms, with the source papers' own definitions: moral identity → moral awareness / moral conation → ethical workplace behaviour; and ethical leadership or ethical climate → moral conation → ethical workplace behaviour",
      "Added a slide on potential theoretical backing and a three-phase research approach",
      "Moved the slide on commonly proposed enablers (justice perceptions, ethical leadership, PsyCap, grit) to the backups",
      "Final deck for tomorrow's seminar shared for faculty review — link below and in the Documents tab"
    ],
    feedback: [
      { from: "Prof. Papri Nath (call)", points: [
          "Following norms is compliance, not ethical behaviour; the research questions can be simplified — RQ1: antecedents of proactive, value-based ethical behaviour; RQ2: do these differ from what deters wrongdoing?",
          "The literature review is incomplete. Kish-Gephart et al. (2010) is too old to anchor the argument; the anchor should be a paper from 2020 or later (including online-first). Identify the scholars actively working in the area and the two schools of thought that publish in reply to each other; find the latest conceptual and review papers.",
          "Studying ethical behaviour is a strengths perspective: look at positive organisational behaviour and positive psychology work, general OB journals, AMR-type conceptual papers, leadership journals and ethics journals, and scholars working on proactive ethical behaviour.",
          "The pre-proposal is expected to have a strong literature review and a tentative framework.",
          "PsyCap does not seem to fit the framework (as a mediator it changes what the dependent variable is). Review what qualifies as a dependent variable in OB research — this also bears on organisational justice versus ethical workplace behaviour, since both could be end states; justice perceptions lead to follower behaviour, so the dependent variable cannot be leader-centred.",
          "Leadership is leadership plus followership; dyadic designs are better received, which may change the unit of analysis. Suggested reading: Haslam, Alvesson & Reicher (2024), \"Zombie leadership: Dead ideas that still walk among us\", The Leadership Quarterly, 35(3), 101770.",
          "The overlap between justice and ethical leadership is a conceptual dilemma: which is the antecedent and which the consequence?"
        ] },
      { from: "Prof. Mukundhan K V (call)", points: [
          "Is the definition of ethical workplace behaviour the authors' or mine? Show the existing definitions, why each is insufficient and how the new definition is built from them; then show how the measure captures it (adapt and pretest scales).",
          "Construct boundaries: show why ethical workplace behaviour is A and not B, and not a subset of B — top journals now expect this.",
          "Society's moral minima is hard to defend: it varies across cultures and Indian subcultures (much of the literature is Western), changes over time, and invites state-versus-trait questions. Consider anchoring the construct in the organisational literature and distinguishing it conceptually from OCB. Asked whether routine = codified in service regulations (in-role) and extraordinary = not codified (by analogy with extra-role behaviour).",
          "Asked whether Kaptein's \"moral norms\" are anchored in the organisation or in society (my answer: built from codes of conduct).",
          "The field's focus on wrongdoing may simply respond to practice — an evolution, not a flaw.",
          "The problematization looks weak: \"why only the negative side — look at it positively\" is a standard positive organisational scholarship move, a trend in the stream rather than an assumption this thesis challenges. Think deeper (for example, a root metaphor unchallenged for a long time). Gap-spotting is not weak; problematization is better; gaps still need to be discussed.",
          "Every variable linked to ethical workplace behaviour needs a theoretical motivation; for moderators, list the candidate individual-level boundary conditions and argue why the chosen one (e.g. moral identity) fits best.",
          "Show a tentative conceptual model (dotted lines acceptable), with open-ended research questions and one or two contextual variables. Put mechanisms on the arrows, not as boxes — testing mechanisms is not the same as testing mediation.",
          "Felt power → ethical workplace behaviour: what is the direction without the moderator? Mechanisms must be tested, not just tenure → ethical behaviour.",
          "Asked whether the moral constructs come from mainstream OB journals or psychology journals (borrowing a concept without its context); satisfied with Business Ethics Quarterly and Academy of Management Review.",
          "PsyCap may have dimension-level effects even without a moral dimension; transformational leadership could replace ethical leadership as moderator; justice is an existing concept.",
          "In his area, a pilot or feasibility check of essay 1 is expected before the pre-proposal; single-essay theses carry 6–8 hypotheses; multi-essay theses suit process models.",
          "A non-significant result should first be checked against measurement and construct validity, not used to change the theory.",
          "Prefers a document: send the written logic for review; changes will not affect the seminar date."
        ] },
      { from: "Prof. Abhishek Kumar Totawar (call)", points: [
          "Look at moral disengagement theory.",
          "Look at affective events theory — whether something similar can be proposed.",
          "Design: a short qualitative study only to confirm the variables and model (not exhaustive), then a survey-based study, then qualitative work again to understand and confirm specific findings.",
          "If no scale for ethical workplace behaviour exists, explore proxy variables (e.g. fairness); scale development may not fit a two-year timeframe."
        ] }
    ],
    takeaways: [
      "Mitchell, Reynolds & Treviño (2020): the field still struggles to define its central term, (un)ethical behaviour, and stronger definitions give greater insight. Broad definitions tend to focus on clear violations such as lying, cheating and stealing. For my thesis: this supports building a precise working definition and setting clear boundaries with neighbouring constructs.",
      "The focus on wrongdoing has persisted over time — from Kish-Gephart et al. (2010) through Sekerka et al. (2014) and Mitchell et al. (2020) to Sumanth et al. (2024), who note limited research on what bolsters moral agency. I have not found a recent review that states outright that the field treats ethics as the absence of wrongdoing, so I do not claim one.",
      "Recent evidence echoes the 1999 challenges, within its own scope: external legal constraints can lower employees' intrinsic motivation on moral tasks (Kundro et al., 2024 — moral–legal conflict, outcome proactivity), and codes of ethics control unethical behaviour only to a limited extent and do not by themselves empower employees' own ethical values (Babri et al., 2021). For my thesis: rules are context rather than a lever for ethical behaviour.",
      "Social cognitive theory is the stronger main lens for the mechanisms: it is the theory used in the recent moral potency studies (Gok et al., 2023; Sumanth et al., 2024) and it also covers moral disengagement. Social information processing explains how leaders and climate signal what is valued; conservation of resources is a possible extension."
    ],
    questions: [
      "Should the moral minimum be anchored in society's moral norms or in organisational norms, given that norms vary across cultures and Indian subcultures?",
      "Can moral identity lead to moral conation, or does it mainly strengthen the effect of context on moral conation? (My proposal; untested in what I have read.)",
      "Which contextual variables and boundary conditions belong in the model? (Not yet finalised.)",
      "Can an existing validated measure, or a proxy, capture ethical workplace behaviour as I define it, or is a new measure needed?"
    ],
    decided: [
      "Acknowledge the DAC's feedback at the seminar and revisit it after the seminar; no change of position before the DAC review",
      "Mechanisms (tentative): moral identity as an antecedent (via moral awareness, and possibly moral conation) and as a possible moderator of the context → moral conation link; PsyCap removed from the mechanisms",
      "Social cognitive theory as the main theoretical lens (tentative)",
      "Moral minimum anchored, for now, in society's moral norms (Treviño et al., 2014), with cultural variation flagged as an open question (tentative)",
      "Research approach (tentative): a short qualitative check of the variables and model, then a survey-based empirical study, then a qualitative follow-up"
    ],
    next: [
      "Present the pre-proposal seminar (21 December, after 11 am)",
      "After the seminar: work through the DAC's feedback point by point, starting with the problematization, the definition anchor, post-2020 literature and a tentative conceptual model",
      "Read Haslam, Alvesson & Reicher (2024), moral disengagement theory, affective events theory, and the original papers behind the definitions used in the deck (Hannah, Avolio & May, 2011; Brown et al., 2005; Salancik & Pfeffer, 1978)"
    ],
    links: [
      { label: "Final pre-proposal seminar deck (for faculty review)", url: "https://docs.google.com/presentation/d/1TpMCi9vjthpx71SsL3gQ5-mJj_Z8MhFu/edit?usp=sharing" }
    ],
    blockers: []
  },
  {
    date: "2026-12-12",
    headline: "First full draft of the seminar deck — shared for comments",
    request: "I would be grateful for your feedback on the first draft of my pre-proposal seminar deck (link below) — on the overall storyline and on any slide you feel should change before the seminar. You can reply to this email or add your comments on the progress page.",
    did: [
      "Finalised the storyboard: 14 main slides, from the CQE and what has changed since, through the phenomenon, the problematization, the research questions and the emerging argument, to the proposed design and my questions for the DAC",
      "Prepared the first full draft of the seminar deck from the storyboard, with backup slides and references (all A*/A on ABDC 2025)",
      "Strengthened the rationale for felt power (slide 12, \"Why felt power? A career-growth path\")",
      "Added definitions of moral identity, moral conation and moral courage to the deck",
      "Shared the deck for comments — link below and in the Documents tab"
    ],
    takeaways: [
      "Felt power as a career-growth path: as employees grow, their authority and discretion grow; senior roles may be weaker situations (my inference from Meyer et al., 2010, not yet tested); authority enlarges the opportunity for both extraordinary ethical behaviour and wrongdoing; and power amplifies a person's direction, which is where moral identity matters (DeCelles et al., 2012).",
      "Measurement: a new measure of ethical workplace behaviour would be developed only if no existing validated measure captures it as I define it (routine and extraordinary forms)."
    ],
    decided: [
      "Use Aquino & Reed's (2002) definition of moral identity",
      "Keep all five questions on the DAC slide, with the question on the CQE variables last",
      "Questions are usually asked after each slide, so the hour covers the presentation and questions together; I will time the first mock seminar"
    ],
    next: [
      "Rehearse and refine the deck (13–14 December)",
      "Citation audit and first mock seminar (15 December)"
    ],
    links: [
      { label: "Pre-proposal seminar deck — draft for comments (Google Slides)", url: "https://docs.google.com/presentation/d/1Z77a6ybtKG7YC3PoJjwVY6mUTu6_VVBf/edit?usp=sharing" },
      { label: "Pre-proposal Seminar Notes (Google Doc)", url: "https://docs.google.com/document/d/1wbaiDAqUgvLBFOuMDvfm3snd2VEwmqOU1cN1484Mufg/edit?usp=sharing" }
    ],
    blockers: [
      "Prof. Abhishek's feedback on the deck draft"
    ]
  },
  {
    date: "2026-12-11",
    headline: "Seminar storyline complete; questions for the DAC",
    did: [
      "Revised my plan for the seminar: the deck is to be ready by 16 December, and I am planning towards a seminar date of 21 December (not yet confirmed)",
      "Redrafted the storyline: the phenomenon, the problematization and the emerging argument",
      "Compiled the complete storyline in a Google Doc, \"Pre-proposal Seminar Notes\" (link below and in the Documents tab)",
      "Drafted the questions I want to put to the DAC",
      "Started identifying A/A* ethics and leadership journals to target for publication"
    ],
    takeaways: [
      "Phenomenon: what enables ethical workplace behaviour, using my working definition (after Treviño et al., 2014, p. 636). The positive side is largely unstudied in the literature I have reviewed.",
      "Problematization: research and practice treat ethical behaviour as a baseline obligation — the absence of wrongdoing — so deterring wrongdoing is taken to be enough. This assumption hides positive conduct, both routine and extraordinary, so my questions now cover both forms.",
      "Emerging argument: a moral capacity may be needed to act ethically. PsyCap gives energy without moral direction; moral identity may supply direction and moral courage or conation the capacity — my own synthesis, not yet tested. Situation strength suggests individual antecedents matter more in weak situations, and extraordinary situations are likely to be weak, which makes the case for focusing on individual-level antecedents with context as a boundary condition."
    ],
    decided: [
      "Priorities to raise with the DAC: the scope (routine and extraordinary ethical behaviour), the mechanism (intervening variables), and career stage in place of generational cohort (tentative)",
      "Organisational justice and ethical leadership are contextual and will be settled later; I will keep the question on the CQE variables on the DAC slide and decide in the room whether to ask it"
    ],
    next: [
      "Storyboard the seminar deck: one line per slide, about 13–14 main slides plus backups"
    ],
    links: [
      { label: "Pre-proposal Seminar Notes (Google Doc)", url: "https://docs.google.com/document/d/1wbaiDAqUgvLBFOuMDvfm3snd2VEwmqOU1cN1484Mufg/edit?usp=sharing" }
    ],
    blockers: []
  },
  {
    date: "2026-12-03",
    headline: "Power, moral identity and the first storyline draft",
    did: [
      "Read DeCelles, DeRue, Margolis & Ceranic (2012) on when power leads to self-interested behaviour, and added my notes to the reading sheet, the Ethics tab and the Construct Boundary Table",
      "Wrote the first draft of the one-page storyline for the seminar"
    ],
    takeaways: [
      "DeCelles et al.: power corrupts people with a weak moral identity and enables those with a strong moral identity to act for the common good (p. 686); moral awareness explains why (p. 682).",
      "For my thesis: as employees grow in an organisation, they may feel more powerful, and whether that feeling leads to ethical or unethical behaviour may depend on their moral identity and moral awareness — some moral variable comes into play.",
      "The paper studies felt power, not formal authority (p. 682), and calls for testing among people with different amounts of actual power (p. 687), so the authority → felt power link in my chain is untested. Moral identity supplies direction and moral awareness supplies recognition; neither is a capacity to act. Moral identity is a candidate for the moral direction that PsyCap lacks.",
      "Practical implication (p. 687): consider moral identity when promoting or empowering people — this fits the career-growth path."
    ],
    questions: [
      "If self-interested behaviour comes at a cost to the organisation, can it be considered unethical?",
      "Could feeling powerless push people towards unethical acts that restore a sense of agency, and how does moral identity interact with it? (My conjecture; powerlessness was not tested in the paper.)"
    ],
    highlight: {
      title: "Storyline — first draft",
      text: "Phenomenon: what aids ethical workplace behaviour, using my working definition. Problematization: ethical behaviour treated as the absence of wrongdoing. Emerging argument: some moral capacity may act as an antecedent — PsyCap has no moral connotation, so moral courage and moral conation are candidates. Codes of conduct strengthen situations: clarity and consistency leave employees discretion, while constraints and consequences push compliance."
    },
    decided: [],
    next: [
      "Finish the one-page storyline",
      "Storyboard the seminar deck"
    ],
    blockers: []
  },
  {
    date: "2026-12-02",
    headline: "Resetting direction: situation strength, the Gioia method and grit",
    did: [
      "Reviewed my guide's feedback against my decisions so far and reset the direction of the work",
      "Read Meyer, Dalal & Hermida (2010), Gioia, Corley & Hamilton (2013) and Credé, Tynan & Harms (2017), and added my notes to the reading sheet",
      "Revised the plan for the days before the seminar deck (due 8 December); some readings moved to after the seminar"
    ],
    takeaways: [
      "Meyer, Dalal & Hermida: situational strength has four facets — clarity, consistency, constraints and consequences. The authors link informational justice to clarity, process and decision control to constraints, and justice consistency to consistency (p. 135); linking consequences to interpersonal justice is my own inference. They also note that voice and process control make situations weaker, not stronger.",
      "In their review, situation strength moderated trait–outcome relationships (stronger in weak situations) in 58% of 352 tests; the authors call this support \"middling\" (p. 133) and note frequent low statistical power (p. 134), while support for restriction of variance is \"fairly convincing\" (p. 133).",
      "For my thesis: codes of conduct, supervisor support, monitoring, and rewards and punishments map onto the four facets. Routine ethical behaviour may occur in strong situations, while crises and extraordinary situations are weaker (unclear, conflicting cues, uncertain consequences), so some individual capacity may decide how an employee behaves — candidates include moral courage, moral identity and self-efficacy. A strong situation is not necessarily an ethical one: strong cues towards targets at any cost would make unethical behaviour uniform, and facets can conflict.",
      "Gioia, Corley & Hamilton: a systematic route from first-order concepts to second-order themes, aggregate dimensions and a grounded model. For my thesis: this could be the method for a qualitative study, treating employees as knowledgeable agents recounting their growth through levels. Interviewing people of different ages at one point in time cannot separate generation, life stage and career stage, so career stage is the main lens and any generational differences are exploratory. The method builds concepts, not a scale, though its concepts can seed items later. I already hold some lenses (the agency chain, situation strength), so I should state them openly and treat the analysis as abductive; retrospective accounts carry recall bias.",
      "Credé, Tynan & Harms: grit correlates very highly with conscientiousness and its higher-order structure is not confirmed; the meta-analysis has no ethical outcomes. For my thesis: grit looks a weak main antecedent — like PsyCap, it gives persistence without moral direction. If retained, use the perseverance facet and control for conscientiousness. Conscientiousness (and honesty–humility) and ethical behaviour may be the better lead to explore."
    ],
    highlight: {
      title: "Routine ethical behaviour and situation strength",
      text: "Organisations rely on codes of conduct and policy manuals to make situations stronger. The facets may not work the same way: with clarity and consistency, employees keep discretion over whether to follow the code; with constraints and consequences, they are pushed to follow it through monitoring and fear of punishment."
    },
    decided: [
      "The seminar will be a progress update for the DAC; no model is needed and the variables need not be locked yet (confirmed)",
      "Keep both routine and extraordinary ethical behaviour — they may have different enablers and follow different paths as employees grow (tentative)",
      "Focus mainly on individual-level antecedents, with context as boundary conditions (tentative)",
      "Agency is mainly the formal authority that comes with growth: tenure → formal authority → felt power, where either link can break for contextual reasons (tentative)",
      "Keep ethical workplace behaviour defined by behaviour, not motive (tentative)"
    ],
    next: [
      "Read DeCelles, DeRue, Margolis & Ceranic (2012) on when power leads to self-interested behaviour",
      "Start the one-page storyline for the seminar"
    ],
    blockers: []
  },
  {
    date: "2026-12-01",
    headline: "Time in theory: when things happen",
    did: [
      "Read Mitchell & James (2001) on building theory that specifies time, and added my notes to the reading sheet",
      "Obtained Ng & Feldman (2015) and four methods papers to read next: Podsakoff et al. (2003), Aguinis, Edwards & Bradley (2017), Ployhart & Vandenberg (2010) and Spector (2019)",
      "Received feedback from my guide; reviewing it on 2 December before the next decisions",
      "Not done today: Gioia et al. (2013) and decision-day preparation"
    ],
    takeaways: [
      "Mitchell & James: theory should inform method on five aspects of time — lag, duration, rate of change, dynamic relationships and reciprocal causation. They set out eight X–Y configurations (from simple causation to mediation and moderation) and three standards for causality: X precedes Y, X and Y covary, and no third variable explains the relationship.",
      "Measurement needs attention to timing, frequency and the stability of what is measured. Effects follow a causal cycle (equilibration, equilibrium and entropic periods), and suitable analytical tools include hierarchical linear modelling, latent growth modelling and pooled time series. The paper also gives steps for theorising time.",
      "For my thesis: I need to theorise the time element of my model — how long before PsyCap is affected, how fast it changes, and how long the change lasts."
    ],
    decided: [],
    next: [
      "Review my guide's feedback against my decisions so far",
      "Re-plan the remaining days before the seminar deck (due 8 December)"
    ],
    blockers: []
  },
  {
    date: "2026-11-30",
    headline: "PsyCap over time, scale development practice and the ethical leadership literature",
    did: [
      "Read Peterson et al. (2011), a longitudinal study of PsyCap and performance; Hinkin (1995), a review of scale development practices; and Den Hartog (2015), a review of ethical leadership",
      "Added notes on all three papers to my reading sheet",
      "Recoded the antecedent tally: deviance and counterproductive-behaviour outcomes are now flagged separately as organisational-norm deviance, and Hoch et al. (2018) is added (ethical leadership → deviance)"
    ],
    takeaways: [
      "Peterson et al.: PsyCap varied within individuals over 7 months, but the trajectory was downward (p. 443) and the change moderate (p. 444) — evidence of variability rather than development; evidence that PsyCap can be developed comes from the intervention studies the paper cites. PsyCap was modelled as a latent variable with its four sub-dimensions as indicators.",
      "Change in PsyCap related to change in supervisor-rated performance and sales. The cross-lagged analysis was exploratory: the authors did not hypothesise causal direction and cannot conclude that PsyCap causes performance (p. 444).",
      "The idea that employees proactively build PsyCap to improve performance (p. 432) is a theoretical claim, not evidence, and does not make PsyCap 'discretionary' in the sense I use for ethical behaviour. That leadership and climate can change PsyCap (p. 432) is also the authors' suggestion, not a finding, and justice is not mentioned — it supports exploring leadership (and possibly justice perceptions) as antecedents of PsyCap, but evidence must come from elsewhere.",
      "No moral or ethical outcome is studied, and what drives change in PsyCap is unexplored — something my model could address. PsyCap can be thought of as a reservoir (p. 433); I am exploring whether it could be framed as a 'moral reservoir', to be checked against the literature (e.g. Avey et al., 2011; Hannah, Avolio & May, 2011) before making any claim.",
      "Hinkin (1995): content, criterion-related and construct validity plus internal consistency; deductive versus inductive item generation; avoid reverse-scored items; about 150 respondents for exploratory and 200 for confirmatory factor analysis. Hinkin expects strong logic and evidence for new scales where scales already exist (p. 983), so before building a new measure of ethical workplace behaviour I must show that no adequate A/A* measure of positive ethical behaviour exists. Scale development could be one study in a multi-study thesis — to decide on decision day.",
      "Den Hartog: Brown et al.'s (2005) definition is the most used; ethical leadership combines the 'moral person' and the 'moral manager'. The 10-item Ethical Leadership Scale combines fairness, voice and rewarding ethical conduct, which may hide their different effects (p. 412); multidimensional alternatives include the ELW (Kalshoven et al., 2011) and an Indian two-dimension measure (Khuntia & Suar, 2004). Low ethical leadership is not high unethical leadership.",
      "In the ethical leadership literature, behavioural outcomes are mostly OCB or deviance — very few studies use employees' ethical behaviour — so why not a separate measure of ethical workplace behaviour? Ethical leadership is operationalised as perceived leader behaviour.",
      "Mediators: moral identity appears as an antecedent of the leader's ethical leadership (Figure 1, p. 419), not as a follower mediator. A general capacity does mediate — self-efficacy, from ethical leadership to performance (p. 417) — but no moral capacity mediates ethical leadership → ethical behaviour. This may be a gap; I need to check A/A* work after 2015 before claiming it.",
      "Ethical leadership overlaps with justice: it correlates .62–.71 with interpersonal, informational and interactional justice, .50 with procedural justice and .72 with transformational leadership (footnote 2, p. 415).",
      "On OCB: it may contain ethical behaviour but goes beyond it (people-related behaviours, alignment with organisational norms). I am not sure OCB scales measure any moral dimension.",
      "Updated antecedent tally: 31 of 44 antecedents were studied only against unethical outcomes; 7 of these are organisational-norm deviance, so excluding them it is 24 of 37. 6 touch the proactive side. Mentions across five sources — a purposive check, not a systematic review."
    ],
    decided: [
      "Tentative: in the antecedent tally, deviance and counterproductive-behaviour outcomes count as unethical, because they carry an ethical connotation — flagged separately so the tally can be reported both ways"
    ],
    next: [
      "Read Mitchell & James (2001) on time in theory building",
      "Read Gioia, Corley & Hamilton (2013) on qualitative rigour in inductive research",
      "Shortlist methods references for after the decision day",
      "Confirm how Kish-Gephart et al. (2010) define the unethical outcome"
    ],
    blockers: [
      "Access to Ng & Feldman (2015)"
    ]
  },
  {
    date: "2026-11-29",
    headline: "Where ethical leadership sits: justice, and other forms of positive leadership",
    did: [
      "Read Koopman et al. (2019) on ethical leadership as a substitute for justice enactment, and Hoch et al. (2018), a meta-analysis on whether ethical, authentic and servant leadership add anything beyond transformational leadership",
      "Read Hoch et al. (2018) in place of Ng & Feldman (2015), which I could not access",
      "Added notes on both papers to my reading sheet; added no rows to the antecedent tally, because the tally tracks antecedents of ethical or unethical behaviour and these papers are about ethical leadership itself"
    ],
    takeaways: [
      "Koopman et al.: justice perceptions are 'ethics-laden' as well as justice-laden. Ethical leadership substitutes for a supervisor's justice enactment (supported). The moderated mediation to OCB was mixed (OCB towards the organisation supported; towards individuals p = .055); to counterproductive behaviour it was supported. The justice perceptions in this paper are the organisational justice my thesis uses.",
      "Ethical leaders may not always enact justice — because of resource costs, competing goals, equality versus equity, or discipline. Low ethical leadership is not the same as unethical leadership.",
      "My take: ethical leadership moderates the link between justice enactment and justice perceptions; under high ethical leadership, ethical leadership alone shapes justice perceptions. Ethical leadership could also be a direct antecedent of justice perceptions — a possible chain of ethical leadership → justice perceptions → ethical behaviour. If ethical leadership is used as a moderator, how high and low ethical leadership are defined matters.",
      "Koopman et al. measured justice with Colquitt (2001), ethical leadership with Brown et al. (2005), and OCB with Lee & Allen (2002). Ethical or unethical workplace behaviour was not measured.",
      "Hoch et al.: transformational leadership correlates highly with authentic and ethical leadership. As currently measured, authentic and ethical leadership add little beyond transformational leadership, except for a few outcomes — ethical leadership explains substantial additional variance in deviance (p. 519) and is relatively important for job satisfaction."
    ],
    decided: [],
    next: [
      "Read Peterson et al. (2011)",
      "Targeted reading of Hinkin (1995)",
      "Den Hartog (2015), if time"
    ],
    blockers: [
      "Access to Ng & Feldman (2015)"
    ]
  },
  {
    date: "2026-11-28",
    headline: "Capacity to act ethically: self-control and moral courage",
    did: [
      "Read the 'Ability' section of Moore & Gino (2015), and Hannah, Avolio & Walumbwa (2011) on authentic leadership, moral courage and ethical and pro-social behaviour, with the authors' 2014 addendum",
      "Added notes on both papers to my reading sheet, and a separate moral courage row to my capacity comparison",
      "Added rows for ethical behaviour, moral courage and pro-social behaviour to the construct-boundary table",
      "Added the antecedents from Moore & Gino's 'Ability' section to my antecedent tally and recoded earlier rows",
      "Checked whether Moore & Gino (2015) or the studies I am using from it are among Francesca Gino's retracted papers"
    ],
    takeaways: [
      "Moore & Gino: 'ability' is mainly the ability to resist temptation, which can be exhausted; there is not enough evidence that it covers proactive or extraordinary ethical behaviour. It resembles PsyCap as a reservoir.",
      "Moore & Gino use 'moral' and 'ethical' as synonyms (p. 240) — I may need to state the same assumption. They also argue that ethics does not admit much precision (p. 240), which is in tension with Suddaby (2010).",
      "Hannah et al.: moral courage may explain why one person acts on a moral judgement and another does not (p. 556) — for example, calling out interviewer bias. Few studies test moral courage → behaviour or its antecedents (p. 556), so moral courage could be a thesis variable.",
      "Authentic leadership must be distinguished from ethical leadership (p. 563). Moral courage as a psychological resource for agency (p. 560) is close to how I framed PsyCap.",
      "The 2014 addendum corrects some figures without changing the results; the fully saturated partial-mediation model was not supported. The evidence still supports (authentic) leadership as an antecedent of this capacity.",
      "Pro-social behaviour looks like a subset of OCB. The definition of moral courage (acting despite danger or personal cost) supplies the 'cost to the person' cell of my construct-boundary table.",
      "Updated antecedent tally: 30 of 43 antecedents were studied only against unethical outcomes; 6 touch the proactive side. This counts mentions across four sources — a purposive check, not a systematic review."
    ],
    decided: [],
    next: [
      "Read Koopman et al. (2019) on ethical leadership as a substitute for justice enactment",
      "Read Hoch et al. (2018) on whether ethical, authentic and servant leadership add anything beyond transformational leadership",
      "Ng & Feldman (2015) on hold until I can get access to it"
    ],
    blockers: [
      "Access to Ng & Feldman (2015)"
    ]
  },
  {
    date: "2026-11-27",
    headline: "Construct clarity, measure development and a revised definition of ethical workplace behaviour",
    did: [
      "Read Suddaby (2010) on construct clarity and Hinkin (1998) on developing survey measures, and added notes on both to my reading sheet",
      "Started a construct-boundary table comparing unethical, routine ethical and extraordinary ethical behaviour with OCB, CWB/deviance, compliance and employee voice (definition, norms, discretion, cost, typical measure, overlap, source); cells without a source are left blank",
      "Critiqued the CQE definition of ethical workplace behaviour against Suddaby's criteria and revised it (version 2 below)",
      "No reading on 23–26 November; shifted the plan by four days — the seminar deck is now due on 8 December"
    ],
    takeaways: [
      "Suddaby: construct clarity has four elements — definitions, scope conditions, relationships with other constructs, and coherence. A good definition captures the essential properties, avoids tautology and is parsimonious; scope conditions cover space, time and values. Clarifying my constructs and their related constructs is critical.",
      "Hinkin: scale development has six steps — item generation, questionnaire administration, initial item reduction, confirmatory factor analysis, convergent/discriminant validity, and replication. Items can be generated deductively or inductively, and content validity is checked before items are finalised. If I build a new measure of ethical workplace behaviour, this process applies, and an inductive approach may be needed.",
      "The CQE definition of ethical workplace behaviour does not meet Suddaby's criteria: 'voluntary' builds in discretion without evidence; requiring conformity to both moral norms and organisational standards conflicts with Treviño et al. (2014), since a behaviour can be consistent with one and not the other; and it tries to be all-encompassing, so it is not parsimonious and its words can be misread."
    ],
    highlight: {
      title: "Definition of ethical workplace behaviour — version 2 (tentative)",
      text: "Ethical workplace behaviour is defined as any workplace behaviour by employees that is subject to moral judgement and conform to society's moral minima or voluntarily going beyond it. (Source to cite: Treviño, den Nieuwenboer & Kish-Gephart, 2014, p. 636.)"
    },
    decided: [
      "Tentative: adopt definition version 2 of ethical workplace behaviour for now"
    ],
    next: [
      "Read the 'Ability' section of Moore & Gino (2015)",
      "Read Hannah, Avolio & Walumbwa (2011)"
    ],
    blockers: []
  },
  {
    date: "2026-11-22",
    headline: "Measuring ethical behaviour, and the problematization statement",
    did: [
      "Read Kaptein (2008) on developing a measure of unethical behaviour in the workplace, and added my notes to the reading sheet",
      "Drafted the assumption and problematization statement for the seminar in two rounds; version 2 is now frozen (below)",
      "Added Hinkin (1998) and Hinkin (1995) on scale development to my reading list",
      "No work on 21 November; shifted the plan by one day — the seminar deck is now due on 4 December"
    ],
    questions: [
      "Why did Kaptein reword positively worded business-code items into negative (unethical) items? Can positive wording be used to build a measure of ethical workplace behaviour?",
      "Where can items for extraordinary ethical behaviour come from? Possible sources: newspaper and business magazine articles, organisational ethics or integrity awards, and journal articles on extraordinary ethical behaviour."
    ],
    highlight: {
      title: "Assumption and problematization statement — version 2",
      text: "Behavioural ethics research and organizational practice treat ethical behaviour as a baseline obligation, commonly understood as the absence of wrongdoing. Kaptein (2008) defines ethical behaviour as adherence to norms and measures only violations. Hence deterring unethical behaviour is taken to be enough. However, Tenbrunsel & Messick (1999) challenge this, stating that deterrence has its own side effects. Their experimental study found that under strong sanctions, people cooperated for business rather than ethical reasons. Moreover, another study by Weaver & Trevino (1999) found that a values-based approach contributed more than a compliance-based approach, which they explain in terms of role identity and perceived organizational support. Beyond all of these, Kish-Gephart et al. (2010) note that the organizational context also shapes ethical conduct. A major review of the field (Trevino et al., 2014) defines extraordinary ethical behaviour as going beyond society's moral minima, focuses primarily on unethical and routine ethical behaviour, and calls for research that encourages ethical behaviour as well as preventing unethical behaviour. Such extraordinary ethical behaviour, being beyond the minimum, is by nature discretionary. So, if ethical behaviour is more than the absence of wrongdoing, then what enables employees to behave ethically, especially in extraordinary ways. More importantly, do those enablers differ from what deters wrong doing?"
    },
    decided: [],
    next: [
      "Read Suddaby (2010) and Hinkin (1998)",
      "Build the construct-boundary table"
    ],
    blockers: []
  },
  {
    date: "2026-11-20",
    headline: "The nature of PsyCap: completing the capacity comparison",
    did: [
      "Read Luthans, Avolio, Avey & Norman (2007) and Luthans (2002)",
      "Filled in the PsyCap rows (hope, efficacy, resilience, optimism) of my capacity comparison: definitions, state-like status, overlaps with moral conation, and whether each could support unethical action",
      "Reworked the seminar preparation plan: 2–3 hours a day, deck ready by 3 December, 4–10 December kept for catch-up and feedback; practitioner conversations moved to after the seminar"
    ],
    takeaways: [
      "All four PsyCap components are state-like; their workplace outcomes are performance, satisfaction, commitment, retention, health and happiness.",
      "Overlaps with moral conation: hope's agency may resemble moral ownership's responsibility; PsyCap efficacy and moral efficacy share the same core definition but differ in target (a work task versus the moral domain), and moral efficacy also includes persistence in the face of moral adversity; resilience overlaps partly with moral efficacy's persistence and with moral courage.",
      "My view: high efficacy, resilience and optimism could each support unethical action — for example, confidence in getting away with it, confidence in handling any consequence, or the belief that outcomes will be positive.",
      "Calling out interviewer bias belongs to both the work domain (hiring good candidates) and the moral domain (fairness to the candidate)."
    ],
    decided: [
      "Ethical workplace behaviour is the fixed outcome of the thesis; all other variables are open to change where the literature supports it",
      "All journal citations will come from A* or A journals on the ABDC 2025 list"
    ],
    next: [
      "Close read of Kaptein (2008)",
      "Draft assumption v1 and problematization statement v1"
    ],
    blockers: []
  },
  {
    date: "2026-11-19",
    headline: "The positive lens: PsyCap versus ethics-specific moral capacities",
    did: [
      "Read Hannah, Avolio & May (2011) on moral maturation and moral conation",
      "Created a new tab in my reading notes comparing six moral capacities — moral courage, moral efficacy and moral ownership (conation); moral complexity, metacognitive ability and moral identity (maturation) — on definitions, developability, overlaps, potential for unethical use and propositions",
      "Partly recoded the antecedent tally (ethical leadership and moral conation now coded as proactive/extraordinary) and added a summary"
    ],
    takeaways: [
      "All six moral capacities are described as malleable, developable and domain-specific.",
      "The three conation components work in tandem: each is necessary but not sufficient (ownership and efficacy without courage may still not produce action).",
      "Moral courage can be bolstered by authentic or ethical leaders who act as moral exemplars and create transparent climates, and also by training.",
      "Moral efficacy is specific to the moral domain and distinct from a person's efficacy in other domains.",
      "Moral ownership can be developed through language, responsibility and reward/control systems, which must be aligned with moral action to avoid pressure towards unethical compliance."
    ],
    decided: [],
    next: [
      "Read Luthans et al. (2007) and Luthans (2002) to complete the PsyCap side of the comparison",
      "Read Suddaby (2010) and Kaptein (2008) and build a construct-boundary table",
      "Write assumption v1 (carried over from Day 2); Moore & Gino (2015) moved to Day 5"
    ],
    blockers: []
  },
  {
    date: "2026-11-18",
    headline: "Is the behavioural ethics literature built around wrongdoing?",
    did: [
      "Read four articles: Treviño, den Nieuwenboer & Kish-Gephart (2014); Kish-Gephart, Harrison & Treviño (2010); Weaver & Treviño (1999); Tenbrunsel & Messick (1999)",
      "Wrote one-page notes on all four papers",
      "Built an antecedent tally of 28 antecedents (source, antecedent, level, outcome studied, form of ethical behaviour, evidence)"
    ],
    takeaways: [
      "All four articles cover both ethical and unethical behaviour, but most focus on reducing unethical behaviour. Weaver & Treviño (1999) is the exception, with mostly positive outcomes.",
      "Constructs that may encourage ethical behaviour: at the individual level, idealism, moral conation, moral attentiveness and moral identity; at the organisational level, ethical climate and ethical culture.",
      "The assumption that ethics is a baseline obligation stays, but managing deviations alone is not enough: compliance-oriented programmes appear to have less impact than values-oriented ones.",
      "Ethical impulse (automatic response) versus ethical calculus (deliberation) may explain why one person speaks up when others do not; moral conation is another possible explanation."
    ],
    decided: [
      "Tentative: differentiate routine from extraordinary ethical behaviour in the thesis — a distinction not made in the CQE proposal or the RBIS paper"
    ],
    next: [
      "Read Hannah, Avolio & May (2011), Moore & Gino (2015) and Luthans (2002)",
      "Draft the first version of the problematization statement"
    ],
    blockers: []
  },
  {
    date: "2026-11-17",
    headline: "Faculty feedback, the problematization method and candidate assumptions",
    did: [
      "Reviewed the 15-point faculty feedback on the CQE proposal and started a 10-day plan for the pre-proposal seminar",
      "Read Sandberg & Alvesson (2011) and Alvesson & Sandberg (2011) on gap-spotting versus problematization, and made notes",
      "Classified all four CQE research gaps as neglect gaps (under-researched areas)",
      "Drafted nine candidate assumptions for problematization",
      "Listed two examples of ethical behaviour that penalties cannot produce: claiming only what was actually spent although policy allows more, and calling out interviewer bias so the organisation does not lose a good candidate"
    ],
    takeaways: [
      "Organisations mostly penalise unethical behaviour and hardly encourage ethical behaviour.",
      "Underlying assumption: all employees are expected to be ethical, so there is no need to encourage ethical conduct; systems that discourage unethical behaviour deter those inclined to act unethically, while ethical employees remain ethical. In short, ethics as a baseline obligation.",
      "In the interviewer-bias example, the person spoke up out of fairness to the candidate, because a good candidate benefits the organisation, and to avoid reputational harm if the candidate spoke about the bias."
    ],
    decided: [],
    next: [],
    blockers: [
      "Feedback from the remaining guides"
    ]
  }
];

// ---------------------------------------------------------------------
//  DOCUMENTS — paste the Google Drive link for each file in "link".
// ---------------------------------------------------------------------
const DOCUMENTS = [
  {
    title: "Master Reference List (articles to read)",
    type: "Excel sheet",
    version: "Updated as I go",
    date: "2026-12-23",
    status: "Ongoing",
    note: "Master list of articles I plan to read for the literature review and model.",
    link: "https://docs.google.com/spreadsheets/d/1hGDIYb6atY6Gr-5dci8Vz1VoiWbu1aps/edit?usp=sharing"
  },
  {
    title: "CXO Interview Guide",
    type: "Word document",
    version: "Draft v1",
    date: "2026-12-23",
    status: "Draft",
    note: "Semi-structured interview guide for CXO-level business leaders (about 45 minutes), with function-specific scenarios.",
    link: "https://docs.google.com/document/d/1n1AvTxsm7i5w-xiKwGxOuuRlAIQ5qTuT/edit?usp=sharing"
  },
  {
    title: "Pre-proposal seminar deck (final, for faculty review)",
    type: "PowerPoint",
    version: "Final",
    date: "2026-12-20",
    status: "Presented",
    note: "Deck for the pre-proposal seminar on 21 December 2026.",
    link: "https://docs.google.com/presentation/d/1TpMCi9vjthpx71SsL3gQ5-mJj_Z8MhFu/edit?usp=sharing"
  },
  {
    title: "Pre-proposal seminar deck (draft for comments)",
    type: "Google Slides",
    version: "Draft 1",
    date: "2026-12-12",
    status: "Superseded",
    note: "First full draft of the pre-proposal seminar deck (26 slides), shared for comments.",
    link: "https://docs.google.com/presentation/d/1Z77a6ybtKG7YC3PoJjwVY6mUTu6_VVBf/edit?usp=sharing"
  },
  {
    title: "Pre-proposal Seminar Notes",
    type: "Google Doc",
    version: "Storyline draft",
    date: "2026-12-11",
    status: "In progress",
    note: "Complete storyline for the pre-proposal seminar: phenomenon, problematization, work done so far, emerging argument and questions for the DAC.",
    link: "https://docs.google.com/document/d/1wbaiDAqUgvLBFOuMDvfm3snd2VEwmqOU1cN1484Mufg/edit?usp=sharing"
  },
  {
    title: "Paper Summaries (reading notes)",
    type: "Google Sheet",
    version: "Updated daily",
    date: "",
    status: "Ongoing",
    note: "Key takeaways and findings from each article I read.",
    link: "https://docs.google.com/spreadsheets/d/1UQi9nGnDiCtfipeN7KW_epbZPnYGvISK-PN96exUy9A/edit?usp=drive_link"
  },
  {
    title: "CQE Research Proposal (submission copy)",
    type: "Word document",
    version: "Submission copy",
    date: "2026-08-17",
    status: "Submitted",
    note: "Version presented to the CQE panel on 17 August 2026.",
    link: "https://docs.google.com/document/d/1lAWYMtBVNedq_mNtuQztii0JQECji3aV/edit?usp=drive_link&ouid=113439754367314812808&rtpof=true&sd=true"
  },
  {
    title: "CQE Final Presentation",
    type: "PowerPoint",
    version: "Final",
    date: "2026-08-17",
    status: "Final",
    note: "Slides used at the CQE presentation.",
    link: "https://docs.google.com/presentation/d/1xaFn0eKSOnSUGO6I9nh7ZVCxyZg-UiK2/edit?usp=drive_link&ouid=113439754367314812808&rtpof=true&sd=true"
  },
  {
    title: "RBIS Conceptual Paper",
    type: "Word document",
    version: "V3",
    date: "",
    status: "",
    note: "Coursework paper that informed the CQE proposal.",
    link: "https://docs.google.com/document/d/1D0QRZJac6k_GJl4e5zFfW1mW28Kp95By/edit?usp=drive_link&ouid=113439754367314812808&rtpof=true&sd=true"
  }
];

// ---------------------------------------------------------------------
//  READING — only articles recorded as read in the daily log.
//  One entry per article; "read" is the date it was first read.
// ---------------------------------------------------------------------
const READING = [
  {
    authors: "Mitchell, M. S., Reynolds, S. J., & Treviño, L. K.",
    year: 2020,
    title: "The study of behavioral ethics within organizations: A special issue introduction",
    journal: "Personnel Psychology, 73(1), 5–17",
    link: "https://doi.org/10.1111/peps.12381",
    type: "Conceptual",
    read: "2026-12-20"
  },
  {
    authors: "DeCelles, K. A., DeRue, D. S., Margolis, J. D., & Ceranic, T. L.",
    year: 2012,
    title: "Does power corrupt or enable? When and why power facilitates self-interested behavior",
    journal: "Journal of Applied Psychology, 97(3), 681–689",
    link: "https://doi.org/10.1037/a0026811",
    type: "Empirical",
    read: "2026-12-03"
  },
  {
    authors: "Meyer, R. D., Dalal, R. S., & Hermida, R.",
    year: 2010,
    title: "A review and synthesis of situational strength in the organizational sciences",
    journal: "Journal of Management, 36(1), 121–140",
    link: "https://doi.org/10.1177/0149206309349309",
    type: "Review",
    read: "2026-12-02"
  },
  {
    authors: "Gioia, D. A., Corley, K. G., & Hamilton, A. L.",
    year: 2013,
    title: "Seeking qualitative rigor in inductive research: Notes on the Gioia methodology",
    journal: "Organizational Research Methods, 16(1), 15–31",
    link: "https://doi.org/10.1177/1094428112452151",
    type: "Methodological",
    read: "2026-12-02"
  },
  {
    authors: "Credé, M., Tynan, M. C., & Harms, P. D.",
    year: 2017,
    title: "Much ado about grit: A meta-analytic synthesis of the grit literature",
    journal: "Journal of Personality and Social Psychology, 113(3), 492–511",
    link: "https://doi.org/10.1037/pspp0000102",
    type: "Meta-analysis",
    read: "2026-12-02"
  },
  {
    authors: "Mitchell, T. R., & James, L. R.",
    year: 2001,
    title: "Building better theory: Time and the specification of when things happen",
    journal: "Academy of Management Review, 26(4), 530–547",
    link: "https://doi.org/10.2307/3560240",
    type: "Conceptual",
    read: "2026-12-01"
  },
  {
    authors: "Peterson, S. J., Luthans, F., Avolio, B. J., Walumbwa, F. O., & Zhang, Z.",
    year: 2011,
    title: "Psychological capital and employee performance: A latent growth modeling approach",
    journal: "Personnel Psychology, 64(2), 427–450",
    link: "https://doi.org/10.1111/j.1744-6570.2011.01215.x",
    type: "Empirical",
    read: "2026-11-30"
  },
  {
    authors: "Hinkin, T. R.",
    year: 1995,
    title: "A review of scale development practices in the study of organizations",
    journal: "Journal of Management, 21(5), 967–988",
    link: "https://doi.org/10.1177/014920639502100509",
    type: "Review",
    read: "2026-11-30"
  },
  {
    authors: "Den Hartog, D. N.",
    year: 2015,
    title: "Ethical leadership",
    journal: "Annual Review of Organizational Psychology and Organizational Behavior, 2, 409–434",
    link: "https://doi.org/10.1146/annurev-orgpsych-032414-111237",
    type: "Review",
    read: "2026-11-30"
  },
  {
    authors: "Koopman, J., Scott, B. A., Matta, F. K., Conlon, D. E., & Dennerlein, T.",
    year: 2019,
    title: "Ethical leadership as a substitute for justice enactment: An information-processing perspective",
    journal: "Journal of Applied Psychology, 104(9), 1103–1116",
    link: "https://doi.org/10.1037/apl0000403",
    type: "Empirical",
    read: "2026-11-29"
  },
  {
    authors: "Hoch, J. E., Bommer, W. H., Dulebohn, J. H., & Wu, D.",
    year: 2018,
    title: "Do ethical, authentic, and servant leadership explain variance above and beyond transformational leadership? A meta-analysis",
    journal: "Journal of Management, 44(2), 501–529",
    link: "https://doi.org/10.1177/0149206316665461",
    type: "Meta-analysis",
    read: "2026-11-29"
  },
  {
    authors: "Moore, C., & Gino, F.",
    year: 2015,
    title: "Approach, ability, aftermath: A psychological process framework of unethical behavior at work",
    journal: "Academy of Management Annals, 9(1), 235–289 (read: 'Ability' section)",
    link: "https://doi.org/10.1080/19416520.2015.1011522",
    type: "Review",
    read: "2026-11-28"
  },
  {
    authors: "Hannah, S. T., Avolio, B. J., & Walumbwa, F. O.",
    year: 2011,
    title: "Relationships between authentic leadership, moral courage, and ethical and pro-social behaviors",
    journal: "Business Ethics Quarterly, 21(4), 555–578",
    link: "https://doi.org/10.5840/beq201121436",
    type: "Empirical",
    read: "2026-11-28"
  },
  {
    authors: "Hannah, S. T., Avolio, B. J., & Walumbwa, F. O.",
    year: 2014,
    title: "Addendum to \"Relationships between authentic leadership, moral courage, and ethical and pro-social behaviors\"",
    journal: "Business Ethics Quarterly, 24(2), 277–279",
    link: "https://doi.org/10.5840/beq201453011",
    type: "Correction",
    read: "2026-11-28"
  },
  {
    authors: "Suddaby, R.",
    year: 2010,
    title: "Editor's comments: Construct clarity in theories of management and organization",
    journal: "Academy of Management Review, 35(3), 346–357",
    link: "https://doi.org/10.5465/amr.35.3.zok346",
    type: "Editorial essay",
    read: "2026-11-27"
  },
  {
    authors: "Hinkin, T. R.",
    year: 1998,
    title: "A brief tutorial on the development of measures for use in survey questionnaires",
    journal: "Organizational Research Methods, 1(1), 104–121",
    link: "https://doi.org/10.1177/109442819800100106",
    type: "Methodological",
    read: "2026-11-27"
  },
  {
    authors: "Kaptein, M.",
    year: 2008,
    title: "Developing a measure of unethical behavior in the workplace: A stakeholder perspective",
    journal: "Journal of Management, 34(5), 978–1008",
    link: "https://doi.org/10.1177/0149206308318614",
    type: "Measure development",
    read: "2026-11-22"
  },
  {
    authors: "Luthans, F., Avolio, B. J., Avey, J. B., & Norman, S. M.",
    year: 2007,
    title: "Positive psychological capital: Measurement and relationship with performance and satisfaction",
    journal: "Personnel Psychology, 60(3), 541–572",
    link: "https://doi.org/10.1111/j.1744-6570.2007.00083.x",
    type: "Empirical",
    read: "2026-11-20"
  },
  {
    authors: "Luthans, F.",
    year: 2002,
    title: "The need for and meaning of positive organizational behavior",
    journal: "Journal of Organizational Behavior, 23(6), 695–706",
    link: "https://doi.org/10.1002/job.165",
    type: "Conceptual",
    read: "2026-11-20"
  },
  {
    authors: "Hannah, S. T., Avolio, B. J., & May, D. R.",
    year: 2011,
    title: "Moral maturation and moral conation: A capacity approach to explaining moral thought and action",
    journal: "Academy of Management Review, 36(4), 663–685",
    link: "https://doi.org/10.5465/amr.2010.0128",
    type: "Conceptual",
    read: "2026-11-19"
  },
  {
    authors: "Treviño, L. K., den Nieuwenboer, N. A., & Kish-Gephart, J. J.",
    year: 2014,
    title: "(Un)ethical behavior in organizations",
    journal: "Annual Review of Psychology, 65, 635–660",
    link: "https://doi.org/10.1146/annurev-psych-113011-143745",
    type: "Review",
    read: "2026-11-18"
  },
  {
    authors: "Kish-Gephart, J. J., Harrison, D. A., & Treviño, L. K.",
    year: 2010,
    title: "Bad apples, bad cases, and bad barrels: Meta-analytic evidence about sources of unethical decisions at work",
    journal: "Journal of Applied Psychology, 95(1), 1–31",
    link: "https://doi.org/10.1037/a0017103",
    type: "Meta-analysis",
    read: "2026-11-18"
  },
  {
    authors: "Weaver, G. R., & Treviño, L. K.",
    year: 1999,
    title: "Compliance and values oriented ethics programs: Influences on employees' attitudes and behavior",
    journal: "Business Ethics Quarterly, 9(2), 315–335",
    link: "https://doi.org/10.2307/3857477",
    type: "Field survey",
    read: "2026-11-18"
  },
  {
    authors: "Tenbrunsel, A. E., & Messick, D. M.",
    year: 1999,
    title: "Sanctioning systems, decision frames, and cooperation",
    journal: "Administrative Science Quarterly, 44(4), 684–707",
    link: "https://doi.org/10.2307/2667052",
    type: "Experiments",
    read: "2026-11-18"
  },
  {
    authors: "Sandberg, J., & Alvesson, M.",
    year: 2011,
    title: "Ways of constructing research questions: Gap-spotting or problematization?",
    journal: "Organization, 18(1), 23–44",
    link: "https://doi.org/10.1177/1350508410372151",
    type: "Review",
    read: "2026-11-17"
  },
  {
    authors: "Alvesson, M., & Sandberg, J.",
    year: 2011,
    title: "Generating research questions through problematization",
    journal: "Academy of Management Review, 36(2), 247–271",
    link: "https://doi.org/10.5465/amr.2011.59330882",
    type: "Conceptual",
    read: "2026-11-17"
  }
];
