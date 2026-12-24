---
# 首頁：左邊一張個人卡（姓名簡介／Personal info／Skills／Languages），
# 右邊 Timeline / Career / Education / Projects & Notes。
# 只需要改下面嘅文字，版面喺 .vitepress/theme/HomeCV.vue。
layout: page
sidebar: false
pageClass: cv-home # 首頁專用背景色（.vitepress/theme/style.css）

profile:
  name: Yuen Kam Shing (Keith)
  title: Aspiring Data Center Technician
  summary: IT Master's student with 1.5 years of hands-on facility operations, focused on data center infrastructure. Currently in Japan, returning to Hong Kong in February 2027.
  badge: Available February 2027 # 名上面嘅小標籤，唔要就加 #
  # 簡介下面嘅其他按鈕（排喺 Download CV 後面）
  buttons:
    - text: GitHub
      link: https://github.com/kamshing0405
  # highlights:                 # 想加 bullet points 就拎走 # 再逐行加
  #   - ...
  # photo: /image/profile.jpg   # 放相入 public/image/ 再拎走呢行開頭嘅 #
  # ↓ 「Personal info」卡：每行 label + value，有 link 就變成連結
  #   唔想顯示某行，就喺該行（同下一行）開頭加 #
  info:
    - label: Location
      value: Hong Kong・Japan
    - label: Interview
      value: Online only
    # - label: LinkedIn
    #   value: your-name
    #   link: https://www.linkedin.com/in/your-name
  # 會喺按鈕列加一個「Copy email」按鈕（撳一下複製地址）
  email: kamshing405@gmail.com
  # Download CV 按鈕（主按鈕）。PDF 未放好之前 cvPending: true，按鈕會顯示「Coming soon」而且撳唔到。
  # 補 CV：將 PDF 放入 public/cv/（檔名同下面一致），再刪走 cvPending 嗰行。
  cv: /cv/Yuen-Kam-Shing-CV.pdf
  skills:
    technical:
      - Networking
      - Azure
      - MS Office
    operations:
      - BMS monitoring
      - HVAC break/fix
      - Inventory control
      - 24/7 shift work
    # 自學嘅 data center 知識（標題會寫明 self-study）
    datacenter:
      - Cooling
      - Power distribution
      - Structured cabling
      - Rack design
      - Fire protection
      - Physical security
  # level: 1–5 dots
  languages:
    - name: Cantonese
      level: 5
      label: Native
    - name: Mandarin
      level: 5
      label: Native
    - name: English
      level: 4
      label: Fluent
    - name: Japanese
      level: 3
      label: JLPT N2

# Timeline tab：每年做咗乜（新年份放最上）
# type 決定圓角標籤：job / education / learning / life
timeline:
  - year: 2027
    items:
      - type: job
        text: Job searching
  - year: 2026
    items:
      - type: education
        text: Studying IT Master Degree
  - year: 2025
    items:
      - type: education
        text: Studying IT Master Degree
      - type: job
        text: Farmer (Half-year)
      - type: life
        text: New journey in Japan and learning Japanese
  - year: 2024
    items:
      - type: job
        text: Executive Assistant (PhD Program)
      - type: learning
        text: Passed JLPT N2
      - type: life
        text: Back to Hong Kong and Apply Japan working visa
      - type: job
        text: Finished at Hotel Houseperson (Full-time)
  - year: 2023
    items:
      - type: job
        text: Hotel Houseperson (Full-time)
  - year: 2022
    items:
      - type: job
        text: Hotel Houseperson (Full-time)
      - type: life
        text: New journey in canada
      - type: education
        text: Graduated with a Bachelor's Degree
  - year: 2021
    items:
      - type: job
        text: Audit Summer Intern
  - year: 2020
    items:
      - type: job
        text: Accounting Assistant (Part-time)

# Career tab：每份工收埋做一行，撳先展開（第一份預設打開）
# tags = 行尾嘅關鍵字；minor: true 嘅會合併做最底嘅「Earlier roles」
# Earlier roles 嗰行嘅 tags = 各份 minor 工嘅 tags 加埋
# 一次只會打開一份；撳另一份，之前嗰份會自動收埋
# 想加相：將相放入 public/image/，再喺嗰份工加
#   一張（顯示喺重點右邊）：
#     image: /image/your-photo.jpg
#     caption: 相下面嘅小字（可唔寫）
#   幾張（重點上面，一次一張，撳圖下面嘅圓點轉下一張）：
#     images:
#       - src: /image/a.jpg
#         alt: 相嘅文字描述
#         caption: 小字（可唔寫）
#         fit: contain      # logo 用：成張顯示唔裁切（可唔寫）
# 同 data center 直接有關嘅 tags：喺 Career 入面會變藍色，其他維持灰色
highlightTags:
  - Environment monitoring
  - Temperature and humidity
  - Power monitoring
  - BMS
  - HVAC
  - Break/fix

career:
  - role: Farmer
    company: Season Limited Company, Kyoto
    period: Mar 2025 – Aug 2025
    tags: [Environment monitoring, Temperature and humidity, Power monitoring]
    points:
      - Monitored temperature, humidity, ventilation and power across greenhouse facilities; logged daily readings to support early fault detection
      - Performed physical work including lifting up to 25 kg (55 lbs) and extended on-site hours
  - role: Executive Assistant (PhD Program)
    company: The Hong Kong Polytechnic University
    period: May 2024 – Sep 2024
    tags: [Ticketing, Prioritization, Documentation]
    points:
      - Managed 100+ weekly request tickets from PhD students and faculty (funding, procurement, events), prioritizing by urgency and deadlines
      - Maintained documentation, records database and department website
  - role: Hotel Houseperson
    company: Riviera Hotel & Conference Centre Calgary Airport, Canada
    period: Aug 2022 – Mar 2024
    tags: [BMS, HVAC, Break/fix, Escalation, Inventory control]
    points:
      - Monitored building systems (HVAC, lighting, power) via BMS across a 300-room hotel, escalating faults to the maintenance team
      - Assisted technicians with break/fix repairs on HVAC units, lighting and AV equipment
      - Maintained a labeled inventory system for 30+ SKUs, ensuring parts availability
      - Recognized as Best Team Player of the Year
  - role: Audit Summer Intern
    company: Linkers CPA Limited, Hong Kong
    period: Jun 2021 – Aug 2021
    minor: true
    tags: [Standard procedures, Confidential data]
    points:
      - Followed standardized audit procedures and documentation requirements across clients in Hong Kong, China, Singapore and Taiwan
      - Prepared accurate, review-ready working papers, handling confidential client financial data under strict data-handling policies
  - role: Accounting Assistant (Part-time)
    company: Huasheng Engineering Co., Ltd, Hong Kong
    period: Jun 2020 – Dec 2020
    minor: true
    tags: [Data accuracy]
    points:
      - Worked with the technical team and auditors to improve data accuracy in an automated billing system, tracing and resolving data errors
      - Maintained structured records (vouchers, monthly statements, schedules) with consistent filing and version control

# Education tab：每個學位一張大卡
#   status  = 藍色標籤（例如 In progress），冇寫就用灰色標籤顯示 period
#   location / period = 標題右邊嘅小字
#   points  = 卡入面嘅重點（逐行）
#   courses = 相關科目 chips（可唔寫）
education:
  - degree: Master of Information Technology (Professional)
    school: The Kyoto College of Graduate Studies for Informatics
    location: Kyoto, Japan
    period: 2026 – Present
    status: In progress
    points:
      - Studying with a focus on data center infrastructure and networking
      - Building on CompTIA Network+ and Azure Fundamentals with self-study notes on cooling, power and cabling
    # courses:            # 填返實際讀過、同 data center / network 有關嘅科目
    #   - Course name
  - degree: Bachelor's Degree in Accounting
    school: The Hong Kong Polytechnic University
    location: Hong Kong
    period: Graduated Jul 2022
    points:
      - Trained in standardized procedures, documentation and data accuracy
      - Applied in audit and accounting roles handling confidential client data

certifications:
  - name: CompTIA Network+
    desc: Networking
  - name: Azure Fundamentals (AZ-900)
    desc: Microsoft Certified
  - name: IT Passport
    desc: Japan's national IT fundamentals exam (IPA)
  - name: JLPT N2
    desc: Japanese

# 計劃考嘅證書（同 CV 一致）
planned:
  - CCNA (in progress, Feb 2027)
  - CCNP

# Projects & Notes tab：上面係作品（projects），下面係筆記（learning）
#   status = 標題上面嘅小標籤；tags = 用到嘅技術；link = 「Visit site」按鈕
#   image  = 截圖，放入 public/image/projects/（可唔寫）
projects:
  - title: Ume Nihongo (梅花日語)
    desc: JLPT learning website for Traditional Chinese speakers
    status: Live
    link: https://umenihongo.com
    image: /image/projects/umenihongo.png
    imageAlt: Home page of the Ume Nihongo website
    points:
      - Built and run a live site with 130+ grammar pages and 1,800+ vocabulary pages (N5–N4)
      - Set up the domain, deployment, database, user login and audio hosting
      - Added flashcards with spaced repetition and practice quizzes
    tags: [Nuxt, Supabase, Vercel, Cloudflare]

learning:
  - title: Data Center Operations (DCO)
    desc: Server hardware, fiber, networking and daily operations
    link: /datacenter/00_AWS_DCO_Interview
  - title: Data Center
    desc: Design, cooling, power, cabling, security
    link: /datacenter/02_Whatisdatacenter
  - title: Network+
    desc: CompTIA Network+ exam notes
    link: /networkplus/00_Overview
  - title: CS 168
    desc: Internet architecture and protocols
    link: /cs168/01_Overview
---

<HomeCV />
