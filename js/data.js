/*
  data.js - all my content in one place
  main.js reads these three lists and builds the projects, grades and
  experience sections from them, so I never have to touch the HTML to update them.

  It's a .js file instead of .json on purpose: fetching a .json file needs a
  server, but this way the site still works if you just double-click index.html

  to add a new project, copy one of the objects in PROJECTS and change the details
*/

const PROJECTS = [
  {
    "id": "aws-eu-baseline",
    "title": "AWS EU Baseline",
    "featured": true,
    "year": "2026",
    "level": "Personal",
    "context": "Personal open-source project",
    "categories": [
      "cloud",
      "security"
    ],
    "summary": "Reusable OpenTofu modules that set up a secure AWS account limited to EU regions, with every control mapped to GDPR Article 32 in plain English.",
    "highlights": [
      "Encrypted private S3 storage, CloudTrail audit logging, a budget alarm, an IAM password policy and an account-wide S3 public access block",
      "Checkov scan: 81 checks passed, 0 failed. Prowler scan of the live account: fixed 8 findings and documented the rest",
      "GitHub Actions runs format, validation and security checks on every pull request"
    ],
    "stack": [
      "AWS",
      "OpenTofu",
      "GitHub Actions",
      "Checkov",
      "Prowler"
    ],
    "links": {
      "github": "https://github.com/esthernduribe/aws-eu-baseline"
    },
    "images": [],
    "figures": [
      {
        "value": "81/81",
        "label": "Checkov checks passed"
      },
      {
        "value": "8",
        "label": "Prowler findings fixed"
      },
      {
        "value": "EU",
        "label": "regions only, mapped to GDPR Art. 32"
      }
    ]
  },
  {
    "id": "rfid-attendance",
    "title": "RFID Attendance Cloud Monitor",
    "featured": false,
    "year": "2026",
    "level": "Year 3",
    "context": "Year 3 team project (3 people), BTech Networking Technologies",
    "categories": [
      "iot",
      "cloud"
    ],
    "summary": "An IoT attendance system: students tap an RFID card and their attendance is logged to Google Sheets in real time over Wi-Fi.",
    "role": "I built and wired all of the hardware: the ESP32, RFID reader, OLED display, LED and buzzer.",
    "highlights": [
      "Wired the RFID reader over SPI and the OLED display over I2C, and set up power distribution across the breadboard",
      "Fixed hardware faults during testing: bypassed a broken power port, stabilised the power rails and corrected wrong GPIO pin mappings",
      "Scans are checked against authorised cards, then sent by HTTP to a Google Apps Script that timestamps each entry"
    ],
    "stack": [
      "ESP32",
      "MFRC522 RFID",
      "Arduino C++",
      "Google Apps Script",
      "Google Sheets"
    ],
    "links": {},
    "images": [
      {
        "src": "assets/img/projects/rfid.webp",
        "alt": "Breadboard with an ESP32, OLED display, RFID reader and buzzer wired together"
      }
    ]
  },
  {
    "id": "network-security-lab",
    "title": "Virtual Network Security Lab",
    "featured": false,
    "year": "2026",
    "level": "Year 4",
    "context": "Private Cloud Architecture (Year 4, BSc Cloud Computing)",
    "categories": [
      "networking",
      "security"
    ],
    "summary": "A segmented virtual network in VirtualBox with a pfSense firewall routing between a Kali Linux attacker and a Metasploitable 2 target.",
    "highlights": [
      "Built and tested each machine, then wired them onto an isolated internal network",
      "Ran penetration tests through the firewall and documented the build in a report and screencast"
    ],
    "stack": [
      "VirtualBox",
      "pfSense",
      "Kali Linux",
      "Metasploitable 2"
    ],
    "links": {},
    "images": [
      {
        "src": "assets/img/projects/lab-nmap.webp",
        "alt": "Nmap scan from Kali Linux finding the open services on the Metasploitable 2 target"
      },
      {
        "src": "assets/img/projects/lab-pfsense.webp",
        "alt": "pfSense firewall console running in VirtualBox"
      }
    ]
  },
  {
    "id": "storage-comparison",
    "title": "Private Cloud Storage: OpenFiler vs TrueNAS",
    "featured": false,
    "year": "2026",
    "level": "Year 4",
    "context": "Private Cloud Architecture (Year 4, BSc Cloud Computing)",
    "categories": [
      "cloud",
      "networking"
    ],
    "summary": "Deployed two storage platforms side by side and compared how they suit different private cloud needs.",
    "highlights": [
      "Set up and configured both platforms in a virtual lab",
      "Compared features, setup effort and use cases in a report and screencast"
    ],
    "stack": [
      "TrueNAS",
      "OpenFiler",
      "VirtualBox"
    ],
    "links": {},
    "images": [
      {
        "src": "assets/img/projects/truenas.webp",
        "alt": "TrueNAS dashboard in my virtual lab"
      },
      {
        "src": "assets/img/projects/openfiler.webp",
        "alt": "OpenFiler volume group with an XFS share and an iSCSI volume"
      }
    ]
  },
  {
    "id": "hm-dashboard",
    "title": "H&M Retail Sales Dashboard",
    "featured": false,
    "year": "2026",
    "level": "Year 4",
    "context": "Data Visualisation (Year 4, BSc Cloud Computing)",
    "categories": [
      "data"
    ],
    "summary": "An interactive Tableau dashboard built on a year of real H&M transaction data, cleaned and sampled in Python first.",
    "highlights": [
      "Prepared millions of rows down to one year and a 10% customer sample with a Python script",
      "Measure selector parameter and linked filter actions let users explore sales by product and customer"
    ],
    "stack": [
      "Tableau",
      "Python",
      "pandas"
    ],
    "links": {},
    "images": [
      {
        "src": "assets/img/projects/hm-dashboard.webp",
        "alt": "Tableau dashboard showing H&M sales by age band, by week and by product group"
      }
    ]
  },
  {
    "id": "bash-labs",
    "title": "Bash Automation Labs",
    "featured": false,
    "year": "2026",
    "level": "Year 4",
    "context": "Year 4, BSc Cloud Computing",
    "categories": [
      "cloud"
    ],
    "summary": "Weekly Bash scripting work on a Google Cloud VM, version-controlled on GitHub.",
    "highlights": [
      "Scripts for automating everyday Linux admin tasks",
      "Worked entirely on a cloud VM over SSH"
    ],
    "stack": [
      "Bash",
      "Linux",
      "Google Cloud",
      "Git"
    ],
    "links": {
      "github": "https://github.com/esthernduribe/EPA-2026-2027"
    },
    "images": []
  },
  {
    "id": "latte-bar",
    "title": "Latte Bar Café Website",
    "featured": false,
    "year": "2025",
    "level": "Year 2",
    "context": "Year 2 pair project, Server-side Web Development",
    "categories": [
      "web"
    ],
    "summary": "A multi-page café website with a member login, built from a sitemap and wireframes and secured on the server with PHP.",
    "highlights": [
      "Built every page from the team's sitemap and wireframes, and passed the W3C HTML and CSS validators",
      "JavaScript form checks give instant, plain-language error messages next to the field, backed up by PHP validation on the server",
      "Protected against XSS with htmlspecialchars and trim, and used PHP sessions to keep users logged in securely",
      "Applied universal design principles and Nielsen's usability heuristics, plus basic SEO with clear headings and image alt text"
    ],
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "Sessions"
    ],
    "links": {},
    "role": "I wrote the code (the HTML, CSS, JavaScript and PHP), and my teammate produced the sitemap and the report.",
    "images": [
      {
        "src": "assets/img/projects/latte-home.webp",
        "alt": "Latte Bar website home page"
      },
      {
        "src": "assets/img/projects/latte-menu.webp",
        "alt": "Latte Bar menu page with drinks and prices"
      }
    ]
  },
  {
    "id": "rtc-clock",
    "title": "Real-Time Clock on Seven-Segment Displays",
    "featured": false,
    "year": "2025",
    "level": "Year 2",
    "context": "Year 2 individual project, Microcontrollers & Electronics",
    "categories": [
      "iot"
    ],
    "summary": "A digital clock built on PIC microcontrollers, moving from simple software delays to accurate interrupt-driven timekeeping.",
    "highlights": [
      "Wrote the clock in C, simulated it in Proteus, then flashed it to real hardware on a MATRIX board",
      "Ported the design from a PIC16F88 to a PIC16F877A with only small code changes",
      "Replaced delay loops with external and Timer 0 interrupts, which cut the clock drift seen in hardware testing"
    ],
    "stack": [
      "C",
      "PIC16F88",
      "PIC16F877A",
      "Proteus",
      "Interrupts"
    ],
    "links": {},
    "images": [
      {
        "src": "assets/img/projects/rtc-board.webp",
        "alt": "PIC development board showing the time on red seven-segment displays"
      },
      {
        "src": "assets/img/projects/rtc-sim.webp",
        "alt": "Proteus simulation of the clock circuit showing 00:59"
      }
    ]
  },
  {
    "id": "portfolio",
    "title": "This Portfolio",
    "featured": false,
    "year": "2026",
    "level": "Year 4",
    "context": "Data Visualisation (Year 4, BSc Cloud Computing)",
    "categories": [
      "web"
    ],
    "summary": "The site you're on. I built it mobile first with Bootstrap 5 and plain JavaScript. The projects, grades and experience are stored as data, and JavaScript builds them on the page, so adding a new project is quick.",
    "highlights": [
      "Project filter and search, a grades chart, a live GitHub feed and a dark mode",
      "Works on phones, tablets and desktops, and with just a keyboard"
    ],
    "stack": [
      "Bootstrap 5",
      "JavaScript",
      "Chart.js",
      "GitHub Pages"
    ],
    "links": {},
    "images": [
      {
        "src": "assets/img/projects/portfolio.webp",
        "alt": "This portfolio on a desktop screen"
      }
    ]
  }
];

const EXPERIENCE = [
  {
    "role": "IT Support Analyst (Service Desk)",
    "company": "Eir Business (Eir Evo)",
    "location": "Dublin",
    "dates": "Feb 2026 to Aug 2026",
    "intro": "First-line support for client organisations across Ireland, on the service desk of a managed services provider.",
    "stats": [
      {
        "value": "400+",
        "label": "tickets resolved"
      },
      {
        "value": "~70%",
        "label": "fixed at first contact"
      },
      {
        "value": "15+",
        "label": "tickets a week, above target"
      }
    ],
    "bullets": [
      "Managed the full account lifecycle for starters and leavers across multiple clients in Entra ID, Active Directory, Exchange and Intune, including MFA resets",
      "Ran remote sessions to install software, update drivers and fix hardware faults on users' devices",
      "Built distribution groups and shared mailboxes, and used message tracing to find and fix a mailbox delivery fault",
      "Passed bigger issues on to the infrastructure and specialist teams with full notes, so they didn't have to start from scratch"
    ],
    "cases": [
      {
        "title": "Urgent removal across 100+ devices",
        "text": "A client needed a flagged application removed from over a hundred machines at short notice. I worked through a wave of calls, guiding users through removal and applying policy updates on each device."
      },
      {
        "title": "Phishing awareness campaign",
        "text": "I handled a large part of a client's simulated phishing test: logging every staff response for their reporting, updating spam filters and replying to users. The client used my data to decide who needed more training."
      },
      {
        "title": "Payroll at risk",
        "text": "A payroll administrator's laptops would only connect by cable. I gathered IP and MAC details, linked it to a known infrastructure issue, raised it from P4 to P2 and contacted the team directly, because staff wages depended on it."
      },
      {
        "title": "Two-hour device rescue",
        "text": "A new starter inherited a laptop and phone they couldn't use. I reset the laptop, removed the phone from the old user's profile and talked them through a factory reset by phone until everything worked."
      }
    ],
    "tools": [
      "Microsoft 365",
      "Entra ID",
      "Active Directory",
      "Intune",
      "Exchange",
      "SharePoint",
      "Defender",
      "Bomgar"
    ],
    "datesFull": "23 February 2026 to 22 August 2026",
    "photos": [
      {
        "src": "assets/img/eir-lobby.webp",
        "alt": "Ground floor lobby at the Eir offices in Dublin",
        "caption": "Where I worked for six months"
      },
      {
        "src": "assets/img/eir-atrium.webp",
        "alt": "The atrium of the Eir offices, with the Eir Business area below",
        "caption": "The Eir Business floor"
      }
    ]
  },
  {
    "role": "Call Centre Representative",
    "company": "Abtran",
    "location": "Dublin",
    "dates": "Jan 2024 to Nov 2024",
    "intro": "Handled hundreds of inbound and outbound calls.",
    "stats": [
      {
        "value": "95%",
        "label": "survey completion rate"
      }
    ],
    "bullets": [
      "Worked out what each customer actually needed and explained the next steps",
      "Handled customer details in line with GDPR"
    ],
    "cases": [],
    "tools": []
  }
];

const GRADES = {
  "award": "BTech in Networking Technologies, Merit Grade 2",
  "conferred": "October 2026",
  "note": "Year 3 percentages are approximate, taken from the midpoint of each TU Dublin grade band.",
  "years": [
    {
      "year": "Year 2 (2024/25)",
      "average": 52,
      "modules": [
        {
          "name": "Operating Systems 1",
          "grade": "65%"
        },
        {
          "name": "Switching & Routing Essentials",
          "grade": "56%"
        },
        {
          "name": "Problem Solving with C",
          "grade": "56%"
        },
        {
          "name": "Server-side Web Development",
          "grade": "54%"
        },
        {
          "name": "Fundamentals of Wireless (CCNA)",
          "grade": "54%"
        },
        {
          "name": "Python Programming for Networks",
          "grade": "53%"
        },
        {
          "name": "Work Placement Preparation",
          "grade": "53%"
        },
        {
          "name": "Microcontrollers & Electronics 1",
          "grade": "51%"
        },
        {
          "name": "Microcontrollers & Electronics 2",
          "grade": "51%"
        },
        {
          "name": "Business Management",
          "grade": "50%"
        },
        {
          "name": "Enterprise Networking, Security & Automation (CCNA 3)",
          "grade": "46%"
        }
      ]
    },
    {
      "year": "Year 3 (2025/26)",
      "average": 60,
      "modules": [
        {
          "name": "Fundamentals of Network Security (CCNA Security)",
          "grade": "A2",
          "highlight": true
        },
        {
          "name": "Multimedia Voice & Video Networking",
          "grade": "A3",
          "highlight": true
        },
        {
          "name": "Network Management",
          "grade": "B3"
        },
        {
          "name": "Programming for Networked Systems",
          "grade": "B3"
        },
        {
          "name": "Team Project",
          "grade": "B3"
        },
        {
          "name": "Project Management",
          "grade": "C1"
        },
        {
          "name": "Internet of Things",
          "grade": "C1"
        }
      ]
    }
  ]
};
