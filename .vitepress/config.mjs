import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Keith Yuen.",
  description: "My self-profile and self-learning journey.",
  lang: "en",
  base: "/Self-learning/",
  // Private notes: kept in the repo but not built into the site
  srcExclude: ["datacenter/00.1_InterviewMemo.md"],

  themeConfig: {
    // text shown top-left in the nav bar (browser tab title stays "Keith Yuen.")
    siteTitle: "Home",
    nav: [
      {
        text: "Data Center",
        items: [
          {
            text: "Operations (DCO)",
            link: "/datacenter/00_AWS_DCO_Interview",
          },
          {
            text: "Infrastructure (DCEO)",
            link: "/datacenter/02_Whatisdatacenter",
          },
        ],
      },
      {
        text: "Network",
        items: [
          { text: "Network+", link: "/networkplus/00_Overview" },
          { text: "CS 168", link: "/cs168/01_Overview" },
        ],
      },
    ],
    sidebar: {
      "/cs168/": [
        {
          text: "CS 168",
          items: [
            { text: "Overview", link: "/cs168/01_Overview" },
            { text: "Introduction", link: "/cs168/02_Introduction" },
            { text: "Routing", link: "/cs168/03_Routing" },
            { text: "Transport", link: "/cs168/04_Transport" },
            { text: "Applications", link: "/cs168/05_Applications" },
            { text: "End-to-End", link: "/cs168/06_EndToEnd" },
          ],
        },
      ],
      "/networkplus/": [
        {
          text: "Network+",
          items: [
            { text: "Overview", link: "/networkplus/00_Overview" },
            {
              text: "Networking Concepts",
              link: "/networkplus/01_NetworkingConcepts",
            },
            {
              text: "Network Implementation",
              link: "/networkplus/02_NetworkImplementation",
            },
            {
              text: "Network Operations",
              link: "/networkplus/03_NetworkOperations",
            },
            {
              text: "Network Security",
              link: "/networkplus/04_NetworkSecurity",
            },
            {
              text: "Network Troubleshooting",
              link: "/networkplus/05_NetworkTroubleshooting",
            },
            { text: "Acronym List", link: "/networkplus/06_AcronymList" },
          ],
        },
      ],
      "/datacenter/": [
        // Both groups live in /datacenter/, so the sidebar shows them together
        {
          text: "Operations (DCO)",
          collapsed: false,
          items: [
            {
              text: "Overview",
              link: "/datacenter/00_AWS_DCO_Interview",
            },
            {
              text: "Server Hardware",
              collapsed: false,
              items: [
                { text: "Server Anatomy", link: "/datacenter/server-hardware/01_ServerAnatomy" },
                { text: "ESD & Safety", link: "/datacenter/server-hardware/02_ESDSafety" },
                { text: "CPU", link: "/datacenter/server-hardware/03_CPU" },
                { text: "Memory (RAM)", link: "/datacenter/server-hardware/04_Memory" },
                { text: "Storage", link: "/datacenter/server-hardware/05_Storage" },
                { text: "RAID", link: "/datacenter/server-hardware/06_RAID" },
                { text: "Power Supply (PSU)", link: "/datacenter/server-hardware/07_PowerSupply" },
                { text: "Motherboard & BMC", link: "/datacenter/server-hardware/08_MotherboardBMC" },
                { text: "NIC", link: "/datacenter/server-hardware/09_NIC" },
                { text: "Boot Process", link: "/datacenter/server-hardware/10_BootProcess" },
                { text: "Troubleshooting", link: "/datacenter/server-hardware/11_Troubleshooting" },
              ],
            },
            {
              text: "Fiber & Optics",
              collapsed: false,
              items: [
                { text: "Fiber Basics", link: "/datacenter/fiber-optics/01_FiberBasics" },
                { text: "Connectors & Polarity", link: "/datacenter/fiber-optics/02_ConnectorsPolarity" },
                { text: "Transceivers", link: "/datacenter/fiber-optics/03_Transceivers" },
                { text: "Test Equipment", link: "/datacenter/fiber-optics/04_TestEquipment" },
                { text: "Cleaning & Inspection", link: "/datacenter/fiber-optics/05_CleaningInspection" },
                { text: "Loss Budget", link: "/datacenter/fiber-optics/06_LossBudget" },
                { text: "Troubleshooting", link: "/datacenter/fiber-optics/07_Troubleshooting" },
              ],
            },
          ],
        },
        {
          text: "Infrastructure (DCEO)",
          collapsed: false,
          items: [
            {
              text: "What is data center",
              link: "/datacenter/02_Whatisdatacenter",
            },
            {
              text: "Building design",
              link: "/datacenter/03_DataCenterDesign",
            },
            {
              text: "Cooling System",
              items: [
                { text: "Basic Concepts", link: "/datacenter/04_Cooling" },
                {
                  text: "Data Center Cooling",
                  link: "/datacenter/04.01_Coolingconcept",
                },
              ],
            },
            { text: "Cabling", link: "/datacenter/05_Cabling" },
            {
              text: "Power",
              items: [
                {
                  text: "Electrical concepts",
                  link: "/datacenter/06.1_Electrical",
                },
                {
                  text: "Power Distribution",
                  link: "/datacenter/06.2_PowerDistributionhierarchy",
                },
              ],
            },
            { text: "Standard", link: "/datacenter/07_Standard" },
            {
              text: "Physical security",
              link: "/datacenter/08_PhysicalSecurity",
            },
            {
              text: "Rack Design",
              link: "/datacenter/09_rackdesign",
            },
            { text: "Floor Design", link: "/datacenter/10_floordesign" },
            { text: "Ceiling Design", link: "/datacenter/11_ceilingdesign" },
            { text: "Grounding Design", link: "/datacenter/12_Groundingdesign" },
            { text: "Fire Protection", link: "/datacenter/13_Fireprotection" },
            { text: "Lighting", link: "/datacenter/light" },
          ],
        },
      ],
      "/infosec/": [
        {
          text: "情報セキュリティマネジメント試験",
          items: [
            { text: "試験概要", link: "/infosec/00_Overview" },
            {
              text: "情報セキュリティの基礎",
              link: "/infosec/01_SecurityBasics",
            },
            { text: "脅威と攻撃手法", link: "/infosec/02_ThreatsAndAttacks" },
            {
              text: "情報セキュリティ管理",
              link: "/infosec/03_SecurityManagement",
            },
            {
              text: "情報セキュリティ対策技術",
              link: "/infosec/04_SecurityTechnology",
            },
            {
              text: "関連法規・基準・組織",
              link: "/infosec/05_LawsAndStandards",
            },
          ],
        },
      ],
      "/googleitsupport/": [
        {
          text: "Google IT Support",
          collapsed: true,
          items: [
            { text: "Intro to IT", link: "/googleitsupport/01_IntrotoIT" },
            { text: "Hardware", link: "/googleitsupport/02_hardward" },
            {
              text: "Operating System",
              link: "/googleitsupport/03_Operatingsystem",
            },
            { text: "Networking", link: "/googleitsupport/04_Networking" },
            { text: "Software", link: "/googleitsupport/05_Software" },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/kamshing0405" },
    ],
    // VitePress shows this on pages without a sidebar (e.g. the homepage)
    footer: {
      message: "© 2026 Yuen Kam Shing (Keith) · Built with VitePress",
    },
  },
});
