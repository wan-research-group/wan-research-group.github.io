// ============================================================
// Lab members.
// - Card groups render in order; empty groups are hidden.
// - Names in `groups` are auto-bolded in the publication list.
// - `pastMentees` renders as a compact table at the bottom
//   (inspired by ecoai-group.github.io/team).
// ============================================================
window.PEOPLE = {
  pi: {
    name: "Zishen Wan",
    role: "Assistant Professor",
    photo: "assets/zishen_wan.jpg",
    bio: [
      "Zishen Wan is an Assistant Professor of Computer Science at Columbia University, where he directs the Wan Lab. He is also affiliated with the Department of Electrical Engineering. He is a computer architect and SoC designer working across computer architecture, computer systems, and VLSI design. His group develops cross-layer computing systems that span software system, hardware architecture, and silicon for emerging AI workloads, including embodied, physical, neuro-symbolic, and agentic AI. His group also develops agentic AI methods for the design, optimization, and verification of computing systems.",
      "Before joining Columbia University, he was a Postdoctoral Fellow at Harvard University, working with Prof. Vijay Janapa Reddi. He received his Ph.D. from Georgia Tech in 2025, advised by Prof. Arijit Raychowdhury and Prof. Tushar Krishna. His dissertation, “Tailored Computing: Cross-Layer System, Architecture, and Silicon Co-Design for Physical Intelligence,” received the ACM SIGDA Outstanding Ph.D. Dissertation Award, the FCCM Outstanding Ph.D. Dissertation Award, and Georgia Tech's Colonel Oscar P. Cleaver Award.",
      "His research has been recognized with Best Paper Awards from DAC, IEEE Computer Architecture Letters, and DARPA SRC JUMP 2.0, as well as IEEE Micro Top Picks and ACM SIGDA Research Highlights. He was awarded first-place honors at DAC Ph.D. Forum and ACM Student Research Competition, along with WAIC Yunfan Award and Baidu and Qualcomm Fellowships. He was selected as ML and Systems Rising Star and Cyber-Physical Systems Rising Star, and his work involves close collaboration with IBM, TSMC, Intel, Google, NVIDIA, Qualcomm, and Samsung.",
    ],
    email: "zishen.wan@columbia.edu",
    office: "522 CSB, 500 West 120th Street, New York, NY 10027",
    links: {
      Website: "https://zishenwan.github.io/",
      CV: "https://zishenwan.github.io/data/CV_Zishen_Wan.pdf",
      "Google Scholar": "https://scholar.google.com/citations?user=dt3ImqIAAAAJ&hl=en",
      GitHub: "https://github.com/zishenwan",
      LinkedIn: "https://www.linkedin.com/in/zishen-wan/",
      ORCID: "https://orcid.org/0000-0002-2982-5351",
    },
  },

  // ---- Current members & mentees (cards) ----
  groups: [
    {
      title: "Postdoctoral Researchers",
      members: [],
    },
    {
      title: "PhD Students",
      members: [
        {
          name: "Jiayi Qian",
          role: "Ph.D. Student",
          note: "co-advised with Prof. Tushar Krishna",
          edu: "B.S., Tsinghua University",
          photo: "assets/jiayi_qian.png",
          interests: "AI for computer architecture; ML systems for agentic AI; Accelerators for physical and neuro-symbolic AI",
          email: "jiayiqian@gatech.edu",
          links: {
            Website: "https://jiayi-19.github.io/",
            Scholar: "https://scholar.google.com/citations?user=-yGPXHkAAAAJ&hl=en",
            LinkedIn: "https://www.linkedin.com/in/jiayi-qian-988848294/",
          },
        },
      ],
    },
    {
      title: "MS Students",
      members: [
        {
          name: "Yunyang Lu",
          role: "M.S. Student, Columbia",
          edu: "B.S., HKUST",
          photo: "assets/yunyang_lu.jpg",
          email: "yl6339@columbia.edu",
          links: {
            LinkedIn: "https://www.linkedin.com/in/yunyang-lu-0555572ba/",
          },
        },
        {
          name: "Scott Loftin",
          role: "M.S. Student, Columbia",
          edu: "B.S., UNC-Chapel Hill",
          photo: "assets/scott_loftin.jpg",
          email: "cpl2150@columbia.edu",
          links: {
            LinkedIn: "https://www.linkedin.com/in/scottloftin/",
          },
        },
        {
          name: "Genhao (Arthur) Zhang",
          role: "M.S. Student, Columbia",
          edu: "B.S., Fudan University",
          photo: "assets/genhao_zhang.jpg",
          email: "gz2406@columbia.edu",
          links: {
            LinkedIn: "https://www.linkedin.com/in/genhao-zhang-414021380/",
          },
        },
        {
          name: "Yanxiang Zhu",
          role: "M.S. Student, Columbia",
          edu: "B.S., Fudan University",
          photo: "assets/yanxiang_zhu.jpg",
          email: "yz5479@columbia.edu",
          links: {
            LinkedIn: "https://www.linkedin.com/in/yanxiang-zhu/",
          },
        },
        {
          name: "Zihao Fang",
          role: "M.S. Student, Columbia",
          edu: "B.S., CUHK",
          photo: "assets/zihao_fang.png",
          email: "zf2408@columbia.edu",
          links: {
            Website: "https://fzhwenzhou.github.io/",
          },
        },
        {
          name: "Rishi Khare",
          role: "M.S. Student, Georgia Tech",
          edu: "B.S., UC Berkeley",
          photo: "assets/rishi_khare.jpg",
          email: "rkhare31@gatech.edu",
          links: {
            Website: "https://www.rishiskhare.com/",
            Scholar: "https://scholar.google.com/citations?user=1SFrDE4AAAAJ&hl=en",
            LinkedIn: "https://www.linkedin.com/in/rishi-khare/",
          },
        },
        {
          name: "Jiefu (Jeff) Zhang",
          role: "M.S. Student, Purdue",
          edu: "B.S., Purdue",
          photo: "assets/jeff_zhang.jpg",
          email: "zhan4018@purdue.edu",
          links: {},
        },
      ],
    },
    {
      title: "Undergraduate Students",
      members: [
        {
          name: "Rohit Mahesh",
          role: "B.S. Student, Columbia",
          photo: "assets/rohit_mahesh.jpg",
          email: "rm4336@columbia.edu",
          links: {
            LinkedIn: "https://www.linkedin.com/in/rohit-mahesh-/",
          },
        },
        {
          name: "Yichong Zhang",
          role: "B.S. Student, Tsinghua",
          photo: "assets/yichong_zhang.jpg",
          email: "yichongzhang@gmail.com",
          links: {
            Website: "https://yichongzhang1116.github.io/",
            Scholar: "https://scholar.google.com/citations?user=B-Io7DoAAAAJ&hl=en&oi=ao",
          },
        },
      ],
    },
    {
      title: "Alumni",
      members: [],
    },
    // Member entry format:
    // {
    //   name: "Jane Doe",
    //   role: "Ph.D. Student, 2027-",
    //   note: "co-advised with Prof. X",     // optional smaller line under the role
    //   photo: "assets/jane_doe.jpg",        // optional; monogram shown if omitted
    //   interests: "Neuro-symbolic accelerators",
    //   email: "jane@columbia.edu",          // optional; adds the email icon
    //   links: { Website: "https://...", Scholar: "https://...", LinkedIn: "https://..." },
    // }
    // Member cards show up to three icons: homepage (LinkedIn is used only
    // when there is no Website), Google Scholar, and email. Anything not
    // provided is left out.
  ],

  // ---- Past mentees (compact table) ----
  // Students Prof. Wan mentored before/outside the lab, with where they went next.
  pastMenteesNote:
    "Visiting and intern students we have had the privilege of working with, and where they went next.",
  pastMentees: [
    {
      name: "Chenyu Wang", years: "2024-2026",
      background: "M.S., Princeton",
      highlight: "SLM-Mux (ICLR'26), ArchEval",
      next: "Ph.D., Harvard",
    },
    {
      name: "Yuhang Du", years: "2024-2026",
      background: "B.S., Fudan",
      highlight: "ReCA (ASPLOS'25), Embodied AI System Characterization (ISPASS'25)",
      next: "Ph.D., UCLA",
    },
    {
      name: "Zijun Wang", years: "2025-2026",
      background: "M.S., GaTech",
      highlight: "Faster-MoA (DAC'26)",
      next: "Samsung Semiconductor",
    },
    {
      name: "Yijiahao Qi", years: "2025-2026",
      background: "B.S., Peking",
      highlight: "Faster-MoA (DAC'26)",
      next: "Ph.D., Cornell",
    },
    {
      name: "Logashree Venkatasubramanian", years: "2025-2026",
      background: "M.S., GaTech",
      highlight: "FLARE (arXiv'26)",
      next: "Apple",
    },
    {
      name: "Arnav Ramamoorthy", years: "2025-2026",
      background: "B.S., BITS Pilani",
      next: "M.S., UPenn",
    },
    {
      name: "Jirong Yang", years: "2025-2025",
      background: "B.S., Michigan",
      next: "Ph.D., UT Austin",
    },
    {
      name: "Zhenkun Fan", years: "2023-2025",
      background: "M.S., GaTech",
      highlight: "SATA (DATE'26)",
      next: "Ph.D., GaTech",
    },
    {
      name: "Che-Kai Liu", years: "2022-2024",
      background: "B.S., Zhejiang",
      highlight: "CogSys (HPCA'25), H3DFact (DATE'24)",
      next: "Ph.D., GaTech",
    },
    {
      name: "Ying-Hao Wei", years: "2022-2023",
      background: "M.S., GaTech",
      highlight: "RRAM CIM (ISCAS'25)",
      next: "Micron",
    },
    {
      name: "Katarine Klitzke", years: "2021-2022",
      background: "B.S., GaTech",
      highlight: "Forbes 30 Under 30",
      next: "Microsoft",
    },
  ],

  // ---- Extra names to bold in publication author lists ----
  // Lab members who do not have a card above, or who publish under a
  // different form of their name than the card shows. Everyone in `pi`,
  // `groups`, and `pastMentees` is bolded automatically.
  // "Jiefu Zhang" is the byline of the "Jiefu (Jeff) Zhang" card above;
  // the card deliberately avoids the bare string "Jeff Zhang" so that
  // Prof. Jeff Zhang (ASU), a collaborator on Arborist, is not bolded.
  boldAlso: ["Jiefu Zhang", "Hanchen Yang", "Genhao Zhang"],
};
