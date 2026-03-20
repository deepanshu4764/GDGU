document.addEventListener("DOMContentLoaded", () => {
  const dynamicContent = document.getElementById("dynamic-content");
  const navLinks = document.querySelectorAll(".nav-links a");
  const logo = document.querySelector(".logo");
  const BRAND = {
    hubName: "GD Goenka Hub",
    universityName: "GD Goenka University",
    botName: "GoenkaBot",
    resourcesUrl:
      "https://www.gdgoenkauniversity.com/resources/open-access-e-resources",
    handbookUrl:
      "https://www.gdgoenkauniversity.com/siteassets/images/pdf_file/Student-Handbook-2025-2026.pdf",
    campusLifeUrl: "https://www.gdgoenkauniversity.com/on-campus/",
    eventsUrl:
      "https://www.gdgoenkauniversity.com/on-campus/campus-life/events-celebrations/",
    entrepreneurshipUrl:
      "https://www.gdgoenkauniversity.com/on-campus/clubs/entrepreneurship-club/",
    wellbeingUrl: "https://www.gdgoenkauniversity.com/wellbeing/",
    contactUrl: "https://www.gdgoenkauniversity.com/contact-us/",
    applyUrl: "https://applications.gdgoenkauniversity.com/",
  };

  // Data for branches and subjects
  const branches = {
    "cse-ai": {
      name: "CSE (AI & ML)",
      icon: "fas fa-brain",
      years: {
        1: {
          "1st Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Communication Skills",
            "Programming with Python",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
            "Web Application Development",
          ],
          "2nd Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "Introduction to Data Science",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Discrete Mathematics",
            "Software Engineering",
            "Design and Analysis of Algorithm",
            "Operations Management",
            "Ergonomic Design",
            "Introduction to Internet of Things",
          ],
          "4th Semester": [
            "Database Management Systems",
            "Computer Organization and Architecture",
            "Operating Systems",
            "Data Communication and Computer Networks",
            "Advanced IoT and Real World Applications",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "AI Ethics",
        //     // "AI in Healthcare",
        //     // "Advanced ML",
        //     // "Mobile Computing",
        //   ],
        //   "6th Semester": [
        //     // "Capstone Project",
        //     // "Blockchain",
        //     // "Cyber Security",
        //     // "Cloud Computing",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Data Analytics",
        //     // "Big Data",
        //     // "Information Security",
        //     // "Advanced Algorithms",
        //   ],
        //   "8th Semester": [
        //     // "Distributed Systems",
        //     // "Advanced Topics in AI",
        //     // "IoT",
        //     // "Robotics",
        //   ],
        // },
      },
    },
    cse: {
      name: "CSE",
      icon: "fas fa-desktop",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Programming with C",
            "IT Workshop",
            "Basics of Electrical and Electronics Engineering",
            "Web Application Development",
            "Communication Skills",
          ],
          "2nd Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Data Structures",
            "IT Workshop",
            "Basics of Electrical and Electronics Engineering",
            "Mobile Application Development",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Discrete Mathematics",
            "Database Management Systems",
            "Artificial Intelligence",
            "Operations Management",
            "Ergonomic Design",
            "Object Oriented Programming",
          ],
          "4th Semester": [
            "Design and Analysis of Algorithms",
            "Computer Networks",
            "Operating Systems",
            "Software Engineering",
            "Open Source Technologies",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Big Data",
        //     // "Information Security",
        //     // "Advanced Algorithms",
        //     // "Machine Learning",
        //   ],
        //   "6th Semester": [
        //     // "Artificial Intelligence",
        //     // "IoT",
        //     // "Robotics",
        //     // "Blockchain",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "VLSI Design",
        //     // "Optical Communication",
        //     // "Satellite Communication",
        //     // "Wireless Networks",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in CS",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
    "ece-ai": {
      name: "AI & Data Science",
      icon: "fas fa-microchip",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Fundamentals of Electrical Sciences",
            "Communication Skills",
            "Signals & Systems",
            "Electronics Workshop",
            "Programming Fundamentals",
            "Web Application Development",
          ],
          "2nd Semester": [
            "Environmental Sciences",
            "Applied Physics",
            "Network Analysis and Synthesis",
            "Programming Fundamentals",
            "Web Application Development",
            "Introduction to Data Science",
            "IT Workshop",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Numerical Techniques for Engineers",
            "Analog and Digital Electronics",
            "Data Structures and Algorithms",
            "Electronics Circuit Simulation Workshop",
            "Advanced Electronic Workshop",
          ],
          "4th Semester": [
            "Computer Organization and Architecture",
            "Artificial Intelligence",
            "Analog Communication Systems",
            "Design and Ananlysis of Algorithms",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Deep Learning",
        //     // "Computer Vision",
        //     // "Natural Language Processing",
        //     // "AI Ethics",
        //   ],
        //   "6th Semester": [
        //     // "AI in Healthcare",
        //     // "Advanced ML",
        //     // "Mobile Computing",
        //     // "Distributed Systems",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Data Analytics",
        //     // "Big Data",
        //     // "Information Security",
        //     // "Advanced Algorithms",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in ECE-AI",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
    ece: {
      name: "ECE",
      icon: "fas fa-code-branch",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Fundamentals of Electrical Sciences",
            "Communication Skills",
            "Signals & Systems",
            "Electronics Workshop",
            "Programming Fundamentals",
            "Web Application Development",
          ],
          "2nd Semester": [
            "Environmental Sciences",
            "Applied Physics",
            "Network Analysis and Synthesis",
            "Programming Fundamentals",
            "Web Application Development",
            "Introduction to Data Science",
            "IT Workshop",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Numerical Techniques for Engineers",
            "Digital System Design",
            "Analog Communication Systems",
            "Electronics Circuit Simulation Workshop",
            "Advanced Electronic Workshop",
          ],
          "4th Semester": [
            "Analog Electronics",
            "Electromagnetic Field Theory & Antenna",
            "Digital Communication Systems",
            "Control Systems",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Data Analytics",
        //     // "Big Data",
        //     // "Information Security",
        //     // "Advanced Algorithms",
        //   ],
        //   "6th Semester": [
        //     // "Machine Learning",
        //     // "Artificial Intelligence",
        //     // "Deep Learning",
        //     // "Computer Vision",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Natural Language Processing",
        //     // "AI Ethics",
        //     // "AI in Healthcare",
        //     // "Advanced ML",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in ECE",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
    it: {
      name: "Cyber Security",
      icon: "fas fa-globe",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Communication Skills",
            "Programming with Python",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
          ],
          "2nd Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Object Oriented Programming",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
            "Introduction to Data Science",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Discrete Mathematics",
            "Data Structures and Algorithm",
            "Database Management Systems",
            "Operations Management",
            "Ergonomic Design",
            "Indian Knowledge System",
            "Open Source Technologies",
          ],
          "4th Semester": [
            "Design and Analysis of Algorithms",
            "Operating Systems",
            "Software Engineering",
            "Cloud Computing",
            "Fundamentals of Devops",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Artificial Intelligence",
        //     // "Deep Learning",
        //     // "Computer Vision",
        //     // "Natural Language Processing",
        //   ],
        //   "6th Semester": [
        //     // "AI Ethics",
        //     // "AI in Healthcare",
        //     // "Advanced ML",
        //     // "Capstone Project",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Advanced Topics in IT",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //     // "Data Analytics",
        //   ],
        //   "8th Semester": [
        //     // "Advanced Algorithms",
        //     // "Robotics",
        //     // "IoT",
        //     // "Satellite Communication",
        //   ],
        // },
      },
    },
    aiml: {
      name: "Quantum Computing",
      icon: "fas fa-robot",
      years: {
        1: {
          "1st Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Communication Skills",
            "Programming with Python",
            "Web Application Development",
            "IT Workshop",
            "Basics of Electrical and Electronics Engineering",
          ],
          "2nd Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Object Oriented Programming",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
            "Introduction to Data Science",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Discrete Mathematics",
            "Data Structures and Algorithm",
            "Database Management Systems",
            "Operations Management",
            "Ergonomic Design",
            "Indian Knowledge System",
            "Open Source Technologies",
          ],
          "4th Semester": [
            "Design and Analysis of Algorithms",
            "Operating Systems",
            "Artificial Intelligence",
            "Cloud Computing",
            "Fundamentals of Devops",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Software Engineering",
        //     // "Data Mining",
        //     // "Cloud Computing",
        //     // "Cyber Security",
        //   ],
        //   "6th Semester": [
        //     // "Blockchain",
        //     // "Mobile Computing",
        //     // "Distributed Systems",
        //     // "Advanced Algorithms",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Operating Systems",
        //     // "Computer Networks",
        //     // "Information Security",
        //     // "Web Development",
        //   ],
        //   "8th Semester": [
        //     // "Advanced Topics in AIML",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //     // "Advanced AI",
        //   ],
        // },
      },
    },
    mae: {
      name: "Civil Engineering",
      icon: "fas fa-cogs",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Communication Skills",
            "Elements of Mechanical Engineering",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "Programming Fundamentals",
            "Workshop Practice",
          ],
          "2nd Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Engineering Mechanics",
            "Basics of Electrical and Electronics Engineering",
            "Programming Fundamentals",
            "Introduction to Data Science",
            "Engineering Graphics & CAD Modelling",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Numerical Techniques for Engineers",
            "Production Technology-I",
            "Engineering Materials",
            "Thermal Engineering-I",
            "Machine Drawing Lab",
            "Robotics Lab",
          ],
          "4th Semester": [
            "Thermal Engineering - II",
            "Production Technology - II",
            "Fluid Mechanics and Hydraulic Machines",
            "Strength of Materials",
            "IoT Lab",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Fluid Power Engineering",
        //     // "Refrigeration and Air Conditioning",
        //     // "Tool Design",
        //     // "Advanced Manufacturing Processes",
        //   ],
        //   "6th Semester": [
        //     // "Computational Fluid Dynamics",
        //     // "Composite Materials",
        //     // "Industrial Automation",
        //     // "Quality Management",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Supply Chain Management",
        //     // "Aerospace Engineering",
        //     // "Robotics and Automation",
        //     // "Energy Management",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in MAE",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
    dmam: {
      name: "Mechanical Engineering",
      icon: "fas fa-chart-line",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Communication Skills",
            "Elements of Mechanical Engineering",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "Programming Fundamentals",
            "Workshop Practice",
          ],
          "2nd Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Engineering Mechanics",
            "Basics of Electrical and Electronics Engineering",
            "Programming Fundamentals",
            "Introduction to Data Science",
            "Engineering Graphics & CAD Modelling",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Numerical Techniques for Engineers",
            "Production Technology-I",
            "Engineering Materials",
            "Thermal Engineering-I",
            "Machine Drawing Lab",
            "Robotics Lab",
          ],
          "4th Semester": [
            "Thermal Engineering - II",
            "Production Technology - II",
            "Fluid Mechanics and Hydraulic Machines",
            "Strength of Materials",
            "IoT Lab",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Predictive Analytics",
        //     // "Marketing Automation",
        //     // "CRM Strategies",
        //     // "Ethical Hacking",
        //   ],
        //   "6th Semester": [
        //     // "Capstone Project",
        //     // "Financial Analysis",
        //     // "Advanced Data Mining",
        //     // "Digital Advertising",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Advanced Analytics",
        //     // "Business Intelligence",
        //     // "IoT in Marketing",
        //     // "AI in Marketing",
        //   ],
        //   "8th Semester": [
        //     // "Mobile Marketing",
        //     // "Supply Chain Management",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
        // 5: {
        //   "9th Semester": [
        //     // "Advanced Topics in DMAM",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //     // "Communication Skills",
        //   ],
        //   "10th Semester": [
        //     // "Advanced AI",
        //     // "Capstone Project",
        //     // "Data Analytics",
        //     // "Robotics",
        //   ],
        // },
      },
    },
    mac: {
      name: "Applied Sciences",
      icon: "fas fa-industry",
      years: {
        1: {
          "1st Semester": [
            "Calculus I",
            "Communication Skills",
            "Programming with C",
            "Environmental Sciences",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
          ],
          "2nd Semester": [
            "Calculus II",
            "Applied Physics",
            "Linear Algebra",
            "Programming Tools for Mathematics",
            "Soft Skills and Personality Development",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
          ],
        },
        2: {
          "3rd Semester": [
            // "Thermodynamics",
            // "Fluid Mechanics",
            // "Manufacturing Technology",
            // "Machine Design",
          ],
          "4th Semester": [
            // "Automobile Engineering",
            // "Robotics",
            // "CAD/CAM",
            // "Mechatronics",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Automation",
        //     // "Industrial Automation",
        //     // "CNC Machines",
        //     // "Quality Control",
        //   ],
        //   "6th Semester": [
        //     // "Supply Chain Management",
        //     // "Production Planning",
        //     // "Operations Research",
        //     // "Industrial Management",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Advanced Manufacturing",
        //     // "Renewable Energy Systems",
        //     // "Artificial Intelligence",
        //     // "Machine Learning",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in MAC",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
  };
  const holidays = {
    2025: {
      July: [
        "21 - MBA orientation and commencement",
        "21 - Re-registration for old UID batches",
        "22 to 25 - New batch orientation",
      ],
      August: [
        "13 - Student clubs audition and demo",
        "20 - Photography Club event",
        "27 - Art Club event",
      ],
      September: [
        "03 - Literary Club event",
        "10 - Chess tournament and Red Ribbon Club event",
        "17 - Drama Club event",
        "24 - Fashion Club event",
      ],
      October: [
        "01 - International Day of Older Persons activity",
        "10 - World Food Day celebration",
      ],
      December: ["18 to 19 - Sustainable Futures conference"],
    },
    2026: {
      January: [
        "27 to 29 - Urban horticulture workshop",
        "Spring semester academic activities continue",
      ],
      February: [
        "19 to 20 - Recent Advances in Agriculture conference",
        "26 - Management Fest for students",
      ],
      March: [
        "10 - Kisan Mela",
        "18 to 20 - Acceleron 2026 annual fest",
        "23 to 27 - Alumni Talk Series",
      ],
      April: [
        "10 to 11 - International Conference on AI and Law",
        "14 to 15 - Ideathon interdisciplinary project",
        "16 to 17 - Transcend farewell",
      ],
      May: ["04 - End term theory examinations begin", "22 to 23 - SRAC (R&D)"],
      June: ["19 - International Yoga Day celebration"],
    },
  };
  const dsaQuestions = {
    easy: [
      {
        q: "Write a function that reverses a string.",
        fn: (str) => str.split("").reverse().join(""),
      },
      {
        q: "Check if a number is a palindrome.",
        fn: (num) =>
          num.toString() === num.toString().split("").reverse().join(""),
      },
      {
        q: "Find the largest number in an array.",
        fn: (arr) => Math.max(...arr),
      },
      {
        q: "Check if a string contains a specific character.",
        fn: (str, char) => str.includes(char),
      },
      {
        q: "Sum all numbers in an array.",
        fn: (arr) => arr.reduce((acc, curr) => acc + curr, 0),
      },
    ],
    medium: [
      {
        q: "Write a function to remove duplicates from an array.",
        fn: (arr) => [...new Set(arr)],
      },
      {
        q: "Given an array of integers, return indices of the two numbers such that they add up to a specific target.",
        fn: (arr, target) => {
          for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
              if (arr[i] + arr[j] === target) return [i, j];
            }
          }
          return [];
        },
      },
      {
        q: "Check if a given string is an anagram.",
        fn: (s1, s2) =>
          s1.split("").sort().join("") === s2.split("").sort().join(""),
      },
      {
        q: "Find the factorial of a number.",
        fn: (num) => {
          if (num < 0) return -1;
          else if (num === 0) return 1;
          else {
            return num * dsaQuestions.medium[3].fn(num - 1);
          }
        },
      },
      {
        q: "Check if a number is a prime number.",
        fn: (num) => {
          for (let i = 2, s = Math.sqrt(num); i <= s; i++)
            if (num % i === 0) return false;
          return num > 1;
        },
      },
    ],
    hard: [
      {
        q: "Implement a Binary Search Tree (BST) class with insert and search methods.",
        fn: () =>
          "BST implementation requires more complex code. Please write it in the editor.",
      },
      {
        q: "Given a list of intervals, merge all overlapping intervals.",
        fn: () =>
          "This requires a complex algorithm. Please write it in the editor.",
      },
      {
        q: "Implement a function to find the shortest path in a graph using Dijkstra's algorithm.",
        fn: () =>
          "This is an anced problem. Please write the code in the editor.",
      },
      {
        q: "Given an array, find the maximum subarray sum.",
        fn: () =>
          "This requires dynamic programming. Please write the code in the editor.",
      },
      {
        q: "Implement a function to check for balanced parentheses.",
        fn: () => "This requires a stack. Please write the code in the editor.",
      },
    ],
  };

  let currentQuestions = [];

  const initialEditorCode = `
// Write your code here
function solve(input) {
  // Your code goes here
}

// Example usage:
// console.log(solve("hello"));
// console.log(solve([1, 2, 3, 4]));
`;

  // --- Render Home Function (Full Version) ---
  const renderHome = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "home" }, "", "#home");
    }

    dynamicContent.innerHTML = `
        <section class="welcome-section">
            <div class="welcome-content">
                <h1>${BRAND.hubName}<br>for Students</h1>
                <p>Your campus companion for ${BRAND.universityName}.<br>Explore resources, roadmaps, events, and planning tools in one place.</p>
            </div>
            <div class="cube-container">
                <div class="cube">
                    <div class="face front"></div>
                    <div class="face back"></div>
                    <div class="face right"></div>
                    <div class="face left"></div>
                    <div class="face top"></div>
                    <div class="face bottom"></div>
                </div>
            </div>
        </section>

        <section class="branches-section section">
            <h2>Resources by Program</h2>
            <div class="branches-container">
                ${Object.keys(branches)
                  .map(
                    (key) => `
                    <div class="branch-card" data-branch="${key}">
                        <i class="${branches[key].icon}"></i>
                        <span>${branches[key].name}</span>
                    </div>
                `
                  )
                  .join("")}
            </div>
        </section>

        <section class="section" id="roadmaps-section">
            <h2>Career Roadmaps</h2>
            <p style="text-align:center; color:#a0a0a0; margin-bottom:1.5rem;">
                Scroll sideways to explore career paths. Click a card to open the guide.
            </p>
            <div class="roadmap-container">
                ${Object.keys(roadmapData)
                  .map(
                    (key) => `
                    <div class="roadmap-card" data-roadmap="${key}">
                        <i class="${roadmapData[key].icon}"></i>
                        <h3>${roadmapData[key].title}</h3>
                    </div>
                `
                  )
                  .join("")}
            </div>
        </section>

        <section class="bottom-sections section">
            <div class="games-section card">
                <h2>Games</h2>
                <div class="games-container">
                    <div class="game-card" data-game="tic-tac-toe">
                        <i class="fas fa-times-circle"></i>
                        <span>Tic-Tac-Toe</span>
                    </div>
                    <div class="game-card" data-game="memory">
                        <i class="fas fa-brain"></i>
                        <span>Memory</span>
                    </div>
                    <div class="game-card" data-game="puzzle">
                        <i class="fas fa-puzzle-piece"></i>
                        <span>Puzzle</span>
                    </div>
                    <div class="game-card" data-game="pong">
                        <i class="fas fa-table-tennis"></i>
                        <span>Pong</span>
                    </div>
                    <div class="game-card" data-game="coding">
                        <i class="fas fa-code"></i>
                        <span>Mini Coding Games</span>
                    </div>
                </div>
            </div>
            <div class="quick-notes-section card">
                <h2>Quick Notes</h2>
                <textarea id="notes-area" placeholder="Write your notes here..."></textarea>
                <div class="notes-buttons">
                    <button id="save-note-btn">Save Note</button>
                    <button id="save-pdf-btn">Save as PDF</button>
                </div>
                <div id="saved-notes-container"></div>
            </div>
        </section>
    `;
    loadNotes();
  };
  const renderRoadmapDetails = (roadmapKey) => {
    const data = roadmapData[roadmapKey];
    if (!data) return;

    // Push to history so back button works
    history.pushState(
      { page: "roadmap-detail", key: roadmapKey },
      "",
      `#roadmap/${roadmapKey}`
    );

    const timelineHtml = data.steps
      .map(
        (step, index) => `
        <div class="timeline-item" style="animation: fadeIn 0.5s ease forwards; animation-delay: ${
          index * 0.1
        }s; opacity: 0;">
            <div class="timeline-title">${index + 1}. ${step.title}</div>
            <div class="timeline-desc">${step.desc}</div>
        </div>
    `
      )
      .join("");

    dynamicContent.innerHTML = `
        <section class="section">
            <h2 style="margin-bottom: 0.5rem;">${data.title} Path</h2>
            <p style="text-align: center; color: #a0a0a0; margin-bottom: 2rem;">Follow these steps to master the skill.</p>
            
            <div class="timeline-container">
                ${timelineHtml}
            </div>

            <div style="text-align: center; margin-top: 2rem;">
                <button class="game-back-btn" id="back-to-home-btn">Back to Home</button>
            </div>
        </section>
    `;

    // Add animation keyframes dynamically if not in CSS
    const style = document.createElement("style");
    style.innerHTML = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    document
      .getElementById("back-to-home-btn")
      .addEventListener("click", () => renderHome());
  };

  // Function to render the CGPA calculator
  const renderPerformance = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "cgpa" }, "", "#cgpa");
    }
    // ... leave the rest of the function exactly as it is ...
    dynamicContent.innerHTML = `
                    <section class="performance-section section">
                        <h2>CGPA Calculator</h2>
                        <div class="table-container card">
                            <div id="semester-selector-container">
                                <label for="semester-select">Select Semester:</label>
                                <select id="semester-select"></select>
                            </div>
                            <table id="cgpa-table">
                                <thead>
                                    <tr>
                                        <th>Subject</th>
                                        <th>Credits</th>
                                        <th>Expected Marks</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody id="subjects-table-body">
                                </tbody>
                            </table>
                            <button id="add-subject-btn" class="add-subject-btn">Add Subject</button>
                            <button id="calculate-btn" class="calculate-btn">Calculate CGPA</button>
                            <button id="save-subjects-btn" class="add-subject-btn">Save This Semester's Subjects</button>
                        </div>
                        <div id="cgpa-result"></div>
                    </section>
<section class="target-cgpa-section section">
                        <h2>Advanced Target Calculator</h2>
                        <div class="card">
                            <p style="color:#a0a0a0; margin-bottom: 1.5rem; text-align: center;">
                                Enter your known SGPAs below. We will calculate what you need in the remaining semesters to hit your goal.
                            </p>

                            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; justify-content: center;">
                                <div style="flex: 1; min-width: 200px;">
                                    <label style="display:block; color:#a0a0a0; font-size: 0.9rem; margin-bottom: 5px;">Target Overall CGPA</label>
                                    <input type="number" id="target-cgpa-input" placeholder="e.g. 8.5" step="0.01" min="0" max="10"
                                           style="width: 100%; padding: 10px; background: #2a2a2a; border: 1px solid #444; color: white; border-radius: 5px;">
                                </div>
                                <div style="flex: 1; min-width: 200px;">
                                    <label style="display:block; color:#a0a0a0; font-size: 0.9rem; margin-bottom: 5px;">Achieve this by end of:</label>
                                    <select id="target-horizon" style="width: 100%; padding: 10px; background: #2a2a2a; border: 1px solid #444; color: white; border-radius: 5px;">
                                        <option value="2">Semester 2</option>
                                        <option value="3">Semester 3</option>
                                        <option value="4">Semester 4</option>
                                        <option value="5">Semester 5</option>
                                        <option value="6">Semester 6</option>
                                        <option value="7">Semester 7</option>
                                        <option value="8" selected>Semester 8 (Graduation)</option>
                                    </select>
                                </div>
                            </div>

                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; margin-bottom: 1.5rem;">
                                ${Array(8)
                                  .fill()
                                  .map(
                                    (_, i) => `
                                    <div class="sem-input-group">
                                        <label style="font-size: 0.8rem; color: #7a1f38;">Sem ${
                                          i + 1
                                        }</label>
                                        <input type="number" class="sem-grade-input" id="sem-grade-${
                                          i + 1
                                        }" placeholder="SGPA" min="0" max="10" step="0.01"
                                        style="width: 100%; padding: 8px; background: #1e1e1e; border: 1px solid #333; color: white; border-radius: 5px;">
                                    </div>
                                `
                                  )
                                  .join("")}
                            </div>
                            
                            <button id="calc-advanced-target-btn" class="calculate-btn">Calculate Required Grades</button>
                            
                            <div id="advanced-target-result" style="margin-top: 1.5rem; text-align: center; font-size: 1.2rem; min-height: 2rem; padding: 10px; line-height: 1.6;"></div>
                        </div>
                    </section>
                `;
    setupCalculator();
    setupTargetCgpaCalculator(); // ADD THIS LINE
  };

  const setupTargetCgpaCalculator = () => {
    const targetInput = document.getElementById("target-cgpa-input");
    const horizonSelect = document.getElementById("target-horizon");
    const calcBtn = document.getElementById("calc-advanced-target-btn");
    const resultDiv = document.getElementById("advanced-target-result");

    calcBtn.addEventListener("click", () => {
      const targetCgpa = parseFloat(targetInput.value);
      const horizonSem = parseInt(horizonSelect.value); // When do they want to achieve it?

      if (isNaN(targetCgpa) || targetCgpa < 0 || targetCgpa > 10) {
        resultDiv.innerHTML = `<span style="color:#e0b44c">Please enter a valid Target CGPA (0-10).</span>`;
        return;
      }

      let currentSum = 0;
      let filledCount = 0;
      let emptyCount = 0;

      // Loop through ONLY the semesters included in the horizon
      // (e.g., if Horizon is Sem 2, we only look at inputs 1 and 2)
      for (let i = 1; i <= horizonSem; i++) {
        const input = document.getElementById(`sem-grade-${i}`);
        const val = parseFloat(input.value);

        if (!isNaN(val)) {
          // This semester is done
          currentSum += val;
          filledCount++;
        } else {
          // This semester is future
          emptyCount++;
        }
      }

      if (emptyCount === 0) {
        // User filled all boxes for the selected horizon
        const actualCgpa = currentSum / filledCount;
        let msg = "";
        if (actualCgpa >= targetCgpa) {
          msg = `<span style="color:#7a1f38">Congrats! You have already achieved it. Your CGPA is ${actualCgpa.toFixed(
            2
          )}.</span>`;
        } else {
          msg = `<span style="color:#d4a83f">All semesters in this range are completed. Your final CGPA is ${actualCgpa.toFixed(
            2
          )} (Target missed).</span>`;
        }
        resultDiv.innerHTML = msg;
        return;
      }

      // THE FORMULA:
      // (Target * TotalSems) - (Sum of Current Sems) = (Total Points Needed from Remaining)
      // Required Average = Total Points Needed / Empty Slots
      const totalPointsNeeded = targetCgpa * horizonSem;
      const remainingPointsNeeded = totalPointsNeeded - currentSum;
      const requiredAverage = remainingPointsNeeded / emptyCount;

      if (requiredAverage > 10) {
        resultDiv.innerHTML = `
            You need to average <span style="color:#d4a83f; font-weight:bold; font-size:1.4rem;">${requiredAverage.toFixed(
              2
            )}</span> 
            over the next ${emptyCount} semester(s).<br>
            <span style="font-size: 0.9rem; color: #a0a0a0;">(This is mathematically impossible. Try lowering your target or extending the horizon.)</span>`;
      } else if (requiredAverage <= 0) {
        resultDiv.innerHTML = `
            You are already comfortably above your target!<br>
            Even with 0 SGPA in the next ${emptyCount} semester(s), you'd hit the goal. Keep studying!`;
      } else {
        resultDiv.innerHTML = `
            To reach <span style="color:white">${targetCgpa}</span> by the end of Semester ${horizonSem}:<br>
            You need to average <span style="color:#7a1f38; font-weight:bold; font-size:1.5rem;">${requiredAverage.toFixed(
              2
            )} SGPA</span>
            in the remaining ${emptyCount} semester(s).
        `;
      }
    });
  };

  const renderAboutUs = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "about" }, "", "#about");
    }

    dynamicContent.innerHTML = `
        <section class="about-us-section section">
            <h2>About This Website</h2>
            <div class="card" style="margin-bottom: 2rem;">
                <p>${BRAND.hubName} is a student-focused academic companion built around the pace of life at ${BRAND.universityName}. It brings program-wise resources, roadmaps, a CGPA planner, an event calendar, and personal note-taking into one place.</p>
                <p>${BRAND.universityName} is a NAAC A+ accredited university located on Sohna Gurgaon Road, Sohna, Haryana. This version of the hub uses public university information, the student handbook, and official campus links as a clean starting point for a GD Goenka-specific experience.</p>
            </div>

            <h2>What You Can Use</h2>
            <div class="profiles-container">
                <div class="profile-card">
                    <div class="profile-icon"><i class="fas fa-book-open"></i></div>
                    <h3>Academic Support</h3>
                    <p>Browse program-wise subjects, open resources, and placeholders for notes and past papers that can be expanded over time.</p>
                </div>

                <div class="profile-card">
                    <div class="profile-icon"><i class="fas fa-calendar-days"></i></div>
                    <h3>Campus Planning</h3>
                    <p>Track calendar items, save your own events, and jump quickly to the official handbook and university links.</p>
                </div>

                <div class="profile-card">
                    <div class="profile-icon"><i class="fas fa-compass-drafting"></i></div>
                    <h3>Career Preparation</h3>
                    <p>Use the built-in roadmaps, CGPA planner, and quick notes area to stay organized across semesters.</p>
                </div>
            </div>

            <div class="feedback-section">
                <h3 class="feedback-title">Useful Official Links</h3>
                <p style="text-align: center; color: #a0a0a0; margin-bottom: 2rem; font-size: 1rem;">Open the official pages most students need regularly.</p>

                <div class="official-links-grid">
                    <a href="${BRAND.resourcesUrl}" target="_blank" class="submit-feedback-btn">Open E-Resources</a>
                    <a href="${BRAND.handbookUrl}" target="_blank" class="submit-feedback-btn">Student Handbook</a>
                    <a href="${BRAND.campusLifeUrl}" target="_blank" class="submit-feedback-btn">Campus Life</a>
                    <a href="${BRAND.contactUrl}" target="_blank" class="submit-feedback-btn">Contact University</a>
                </div>
            </div>
        </section>
    `;
  };
  // --- Render Event Calendar (With Delete Option & Fixed PDF) ---
  const renderEventCalendar = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "events" }, "", "#events");
    }

    const today = new Date();
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();

    // Helper: Load custom events from LocalStorage
    const getCustomEvents = () => {
      return JSON.parse(localStorage.getItem("gdgoenka_custom_events") || "{}");
    };

    // Helper: Save custom events
    const saveCustomEvent = (dateStr, eventName) => {
      const events = getCustomEvents();
      if (!events[dateStr]) events[dateStr] = [];
      events[dateStr].push(eventName);
      localStorage.setItem("gdgoenka_custom_events", JSON.stringify(events));
    };

    // Helper: DELETE custom events
    const deleteCustomEvent = (dateStr, index) => {
      const events = getCustomEvents();
      if (events[dateStr]) {
        events[dateStr].splice(index, 1); // Remove the item at index
        // If array is empty, delete the date key entirely to clean up
        if (events[dateStr].length === 0) delete events[dateStr];

        localStorage.setItem("gdgoenka_custom_events", JSON.stringify(events));
        // Re-render to show changes immediately
        renderCalendar(currentMonth, currentYear);
      }
    };

    const renderCalendar = (month, year) => {
      const firstDayOfMonth = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      const monthName = new Date(year, month).toLocaleString("default", {
        month: "long",
      });

      const yearHolidays = holidays[year] || {};
      const monthHolidays = yearHolidays[monthName] || [];
      const customEvents = getCustomEvents();

      let calendarHtml = "";
      for (let i = 0; i < firstDayOfMonth; i++) {
        calendarHtml += "<div></div>";
      }

      for (let i = 1; i <= daysInMonth; i++) {
        const isToday =
          i === today.getDate() &&
          month === today.getMonth() &&
          year === today.getFullYear();

        const holidayObj = monthHolidays.find(
          (h) => parseInt(h.split("-")[0]) === i
        );
        let eventName = holidayObj ? holidayObj.split("-")[1] : "";

        const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(
          i
        ).padStart(2, "0")}`;
        const myEvents = customEvents[dateKey] || [];

        const allEvents = [];
        if (eventName) allEvents.push(eventName);
        if (myEvents.length > 0) allEvents.push(...myEvents);

        const hasEvent = allEvents.length > 0;

        calendarHtml += `
            <div class="day ${isToday ? "today" : ""} ${
          hasEvent ? "has-event" : ""
        }" 
                 onclick="alert('${
                   hasEvent ? "Events: " + allEvents.join(", ") : "No events"
                 }')">
                <span class="day-number">${i}</span>
                ${hasEvent ? `<div class="event-dot"></div>` : ""}
            </div>`;
      }

      document.getElementById(
        "current-month-year"
      ).textContent = `${monthName} ${year}`;
      document.getElementById("calendar-grid").innerHTML = `
        <div class="day header">Sun</div>
        <div class="day header">Mon</div>
        <div class="day header">Tue</div>
        <div class="day header">Wed</div>
        <div class="day header">Thu</div>
        <div class="day header">Fri</div>
        <div class="day header">Sat</div>
        ${calendarHtml}
      `;

      renderUpcomingEventsList(month, year, monthHolidays);
    };

    const renderUpcomingEventsList = (month, year, officialHolidays) => {
      const listContainer = document.getElementById("event-list-container");
      const customEvents = getCustomEvents();
      let listHtml = `<ul class="question-list">`;

      // 1. Official Holidays (No delete button)
      officialHolidays.forEach((h) => {
        listHtml += `<li><span style="color:#e0b44c; font-weight:bold;">${
          h.split("-")[0]
        } ${new Date(year, month).toLocaleString("default", {
          month: "short",
        })}:</span> ${h.split("-")[1]} (Official)</li>`;
      });

      // 2. Personal Events (WITH DELETE BUTTON)
      Object.keys(customEvents).forEach((dateKey) => {
        const [eYear, eMonth, eDay] = dateKey.split("-");
        // Check if event belongs to current view (Year & Month)
        if (parseInt(eYear) === year && parseInt(eMonth) === month + 1) {
          customEvents[dateKey].forEach((evt, index) => {
            listHtml += `
                        <li style="display: flex; justify-content: space-between; align-items: center;">
                            <span>
                                <span style="color:#7a1f38; font-weight:bold;">${eDay} ${new Date(
              year,
              month
            ).toLocaleString("default", { month: "short" })}:</span> 
                                ${evt} (Personal)
                            </span>
                            <i class="fas fa-trash delete-event-btn" 
                               data-date="${dateKey}" 
                               data-index="${index}" 
                               style="color: #d4a83f; cursor: pointer; margin-left: 10px;"
                               title="Remove Event"></i>
                        </li>`;
          });
        }
      });

      listHtml += `</ul>`;
      if (
        officialHolidays.length === 0 &&
        Object.keys(customEvents).length === 0
      ) {
        listHtml =
          "<p style='text-align:center; color:#777;'>No events for this month.</p>";
      }
      listContainer.innerHTML = listHtml;

      // Attach Delete Listeners after rendering HTML
      document.querySelectorAll(".delete-event-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation(); // Prevent list item click if any
          const dDate = e.target.dataset.date;
          const dIndex = e.target.dataset.index;
          if (confirm("Are you sure you want to remove this event?")) {
            deleteCustomEvent(dDate, dIndex);
          }
        });
      });
    };

    dynamicContent.innerHTML = `
        <section class="events-section section">
            <h2>Event Calendar</h2>
            <div class="dashboard-grid">
                <div class="card">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
                        <button id="prev-month-btn" class="option-button" style="padding: 0.5rem 1rem;"> &lt; </button>
                        <h3 id="current-month-year" style="margin:0;"></h3>
                        <button id="next-month-btn" class="option-button" style="padding: 0.5rem 1rem;"> &gt; </button>
                    </div>
                    <div class="calendar-grid" id="calendar-grid"></div>
                </div>

                <div class="card">
                    <h3>Quick Links</h3>
                    
                    <button id="academic-cal-btn" class="academic-cal-btn">
                        <i class="fas fa-file-pdf"></i> View Student Handbook & Calendar
                    </button>
                    
                    <div id="pdf-viewer-container" style="display: none; margin-top: 1rem; border-top: 1px solid #444; padding-top: 1rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span style="color: #e0e0e0; font-weight: bold;">Student Handbook & Calendar</span>
                            <button id="close-pdf-btn" style="background: #d4a83f; color: white; border: none; padding: 2px 10px; border-radius: 4px; cursor: pointer;">Close</button>
                        </div>
                        <iframe id="pdf-frame" src="" width="100%" height="400px" style="border: 1px solid #444; border-radius: 5px; background: white;"></iframe>
                    </div>

                    <hr style="border: 0; border-top: 1px solid #333; margin: 2rem 0;">

                    <h3>Add New Event</h3>
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <input type="date" id="date-picker" value="${
                          today.toISOString().split("T")[0]
                        }" 
                               style="padding: 10px; background: #2a2a2a; border: 1px solid #444; color: white; border-radius: 5px;">
                        <input type="text" id="event-name-input" placeholder="Event Name (e.g., Exam, Fest)" 
                               style="padding: 10px; background: #2a2a2a; border: 1px solid #444; color: white; border-radius: 5px;">
                        <button id="add-event-btn" class="add-subject-btn">Add Event</button>
                    </div>
                    
                    <h3 style="margin-top: 2rem;">Events this Month</h3>
                    <div id="event-list-container"></div>
                </div>
            </div>
        </section>
    `;

    // Navigation Listeners
    document.getElementById("prev-month-btn").addEventListener("click", () => {
      currentMonth--;
      if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
      }
      renderCalendar(currentMonth, currentYear);
    });

    document.getElementById("next-month-btn").addEventListener("click", () => {
      currentMonth++;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }
      renderCalendar(currentMonth, currentYear);
    });

    // --- PDF VIEWER LOGIC (Fixed with Google Docs Viewer) ---
    document
      .getElementById("academic-cal-btn")
      .addEventListener("click", () => {
        const container = document.getElementById("pdf-viewer-container");
        const frame = document.getElementById("pdf-frame");
        // Use Google Docs Viewer for reliable embedding
        const rawPdfUrl =
          BRAND.handbookUrl;
        const embedUrl = `https://docs.google.com/gview?url=${rawPdfUrl}&embedded=true`;

        if (container.style.display === "none") {
          container.style.display = "block";
          // Only set source if not already set (prevents reloading)
          if (frame.src !== embedUrl) {
            frame.src = embedUrl;
          }
        } else {
          container.style.display = "none";
        }
      });

    document.getElementById("close-pdf-btn").addEventListener("click", () => {
      document.getElementById("pdf-viewer-container").style.display = "none";
    });

    // Add Event Logic
    document.getElementById("add-event-btn").addEventListener("click", () => {
      const dateInput = document.getElementById("date-picker").value;
      const nameInput = document.getElementById("event-name-input").value;

      if (dateInput && nameInput) {
        saveCustomEvent(dateInput, nameInput);
        alert(`Event "${nameInput}" added!`);
        document.getElementById("event-name-input").value = "";

        const selectedDate = new Date(dateInput);
        if (
          selectedDate.getMonth() === currentMonth &&
          selectedDate.getFullYear() === currentYear
        ) {
          renderCalendar(currentMonth, currentYear);
        }
      } else {
        alert("Please select a date and enter an event name.");
      }
    });

    renderCalendar(currentMonth, currentYear);
  };
  // Function to render the resources page
  const renderResources = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "resources" }, "", "#resources");
    }
    // ... leave the rest of the function exactly as it is ...
    const savedCourses = JSON.parse(
      localStorage.getItem("gdgoenka_saved_courses") || "null"
    );
    let loadCoursesButton = "";
    if (savedCourses) {
      loadCoursesButton = `<button id="load-saved-courses-btn" class="add-subject-btn" style="margin-top: 1rem;">Load My Saved Courses</button>`;
    }

    dynamicContent.innerHTML = `
                    <section class="resources-section section">
                        <h2>Resources by Program</h2>
                        <div id="search-container">
                            <input type="text" id="search-bar" placeholder="Search for a program...">
                            ${loadCoursesButton}
                        </div>
                        <div class="branches-container" id="branches-container">
                            ${Object.keys(branches)
                              .map(
                                (key) => `
                                <div class="branch-card" data-branch="${key}">
                                    <i class="${branches[key].icon}"></i>
                                    <span>${branches[key].name}</span>
                                </div>
                            `
                              )
                              .join("")}
                        </div>
                    </section>
                `;
    document.getElementById("search-bar").addEventListener("keyup", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const branchCards = document.querySelectorAll(".branch-card");
      branchCards.forEach((card) => {
        const branchName = card.querySelector("span").textContent.toLowerCase();
        if (branchName.includes(searchTerm)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });

    if (savedCourses) {
      document
        .getElementById("load-saved-courses-btn")
        .addEventListener("click", () => {
          if (
            savedCourses &&
            savedCourses.branch &&
            savedCourses.year &&
            savedCourses.semester
          ) {
            renderSemesterSubjects(
              savedCourses.branch,
              savedCourses.year,
              savedCourses.semester
            );
          } else {
            alert("Saved courses data is corrupt or incomplete.");
            localStorage.removeItem("gdgoenka_saved_courses");
          }
        });
    }
  };

  // Function to render a specific branch's year content
  const renderBranchYears = (branchId, addToHistory = true) => {
    if (addToHistory) {
      history.pushState(
        { page: "years", branchId: branchId },
        "",
        `#${branchId}`
      );
    }
    // ... leave the rest of the function exactly as it is ...
    const branch = branches[branchId];
    dynamicContent.innerHTML = `
                    <section class="years-section section">
                        <h2>${branch.name} - Select Year</h2>
                        <div class="years-container" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-top: 2rem;">
                            ${Object.keys(branch.years)
                              .map(
                                (year) => `
                                <div class="year-card" data-branch="${branchId}" data-year="${year}">
                                    <span>${year} Year</span>
                                </div>
                            `
                              )
                              .join("")}
                        </div>
                         <button class="game-back-btn" id="back-to-branches-btn">Back to Branches</button>
                    </section>
                `;
    document
      .getElementById("back-to-branches-btn")
      .addEventListener("click", renderResources);
  };

  const renderYearSemesters = (branchId, year, addToHistory = true) => {
    if (addToHistory) {
      history.pushState(
        { page: "semesters", branchId: branchId, year: year },
        "",
        `#${branchId}/${year}`
      );
    }
    // ... leave the rest of the function exactly as it is ...
    const semesters = branches[branchId].years[year];
    dynamicContent.innerHTML = `
                    <section class="semesters-section section">
                        <h2>${branches[branchId].name} - ${year} Year</h2>
                        <div class="semesters-container" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-top: 2rem;">
                            ${Object.keys(semesters)
                              .map(
                                (semester) => `
                                <div class="semester-card" data-branch="${branchId}" data-year="${year}" data-semester="${semester}">
                                    <span>${semester}</span>
                                </div>
                            `
                              )
                              .join("")}
                        </div>
                        <button class="game-back-btn" id="save-courses-btn" data-branch="${branchId}" data-year="${year}">Save My Courses</button>
                        <button class="game-back-btn" id="back-to-years-btn" data-branch="${branchId}">Back to Years</button>
                    </section>
                `;
    document
      .getElementById("back-to-years-btn")
      .addEventListener("click", () => {
        renderBranchYears(branchId);
      });
    document
      .getElementById("save-courses-btn")
      .addEventListener("click", () => {
        const selectedSemester = prompt(
          "Please enter the semester you want to save (e.g., '1st Semester'):"
        );
        if (selectedSemester && semesters[selectedSemester]) {
          localStorage.setItem(
            "gdgoenka_saved_courses",
            JSON.stringify({
              branch: branchId,
              year: year,
              semester: selectedSemester,
            })
          );
          alert("Courses saved successfully!");
        } else {
          alert("Invalid semester entered.");
        }
      });
  };

  const renderSemesterSubjects = (
    branchId,
    year,
    semester,
    addToHistory = true
  ) => {
    if (addToHistory) {
      // We replace spaces with dashes for a cleaner URL
      history.pushState(
        {
          page: "subjects",
          branchId: branchId,
          year: year,
          semester: semester,
        },
        "",
        `#${branchId}/${year}/${semester.replace(" ", "-")}`
      );
    }
    // ... leave the rest of the function exactly as it is ...
    const subjects = branches[branchId]?.years[year]?.[semester];
    if (!subjects) {
      alert(
        "Course data not found. Please try again or clear your saved courses."
      );
      renderResources();
      return;
    }
    let subjectBoxesHtml = subjects
      .map(
        (subject) => `
                    <div class="subject-box card" data-subject="${subject}" data-branch="${branchId}" data-year="${year}" data-semester="${semester}">
                        <span>${subject}</span>
                    </div>
                `
      )
      .join("");

    dynamicContent.innerHTML = `
                    <section class="subjects-section section">
                        <h2>${semester} Subjects</h2>
                        <div class="subject-boxes-container" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem;">
                            ${subjectBoxesHtml}
                        </div>
                        <button class="game-back-btn" id="back-to-semesters" data-branch="${branchId}" data-year="${year}">Back to Semesters</button>
                    </section>
                `;
  };

  const subjectLinks = {
    default: BRAND.resourcesUrl,
  };

  const pyqLinks = {
    default: "coming-soon.html",
  };
  const renderSubjectOptions = (
    subject,
    branch,
    year,
    semester,
    addToHistory = true
  ) => {
    if (addToHistory) {
      history.pushState(
        {
          page: "options",
          subject: subject,
          branch: branch,
          year: year,
          semester: semester,
        },
        "",
        `#${subject.replace(/ /g, "-")}`
      );
    }

    const notesLink = subjectLinks[subject] || subjectLinks.default;
    const pyqLink = pyqLinks[subject] || pyqLinks.default;

    dynamicContent.innerHTML = `
    <section class="subject-options-section section">
      <h2>${subject}</h2>
      <div class="notes-and-pyq-container" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
        <a href="${notesLink}" target="_blank" style="text-decoration: none">
          <div class="card notes-option" style="padding: 2rem; font-size: 1.5rem">Notes & References</div>
        </a>
        <a href="${pyqLink}" target="_blank" style="text-decoration: none;">
          <div class="card pyq-option" style="padding: 2rem; font-size: 1.5rem;">Past Papers</div>
        </a>
      </div>
      <button class="game-back-btn" id="back-to-subjects" 
              data-branch="${branch || ""}" data-year="${
      year || ""
    }" data-semester="${semester || ""}">
        ${branch ? "Back to Subjects" : "Back to Resources"} 
      </button>
    </section>
  `;

    // Logic: If we have branch info, go back to semester. If not (refreshed page), go to Resources.
    const backBtn = document.getElementById("back-to-subjects");
    backBtn.addEventListener("click", () => {
      if (branch && year && semester) {
        renderSemesterSubjects(branch, year, semester);
      } else {
        renderResources();
      }
    });
  };

  // const renderUnitSelection = (subject, type, branch, year, semester) => {
  //   dynamicContent.innerHTML = `
  //                   <section class="unit-selection-section section">
  //                       <h2>${subject} - ${type.toUpperCase()}</h2>
  //                       <div class="unit-list">
  //                           <ul>
  //                               <li class="card" data-unit="1" data-subject="${subject}" data-type="${type}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Unit-1</li>
  //                               <li class="card" data-unit="2" data-subject="${subject}" data-type="${type}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Unit-2</li>
  //                               <li class="card" data-unit="3" data-subject="${subject}" data-type="${type}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Unit-3</li>
  //                               <li class="card" data-unit="4" data-subject="${subject}" data-type="${type}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Unit-4</li>
  //                           </ul>
  //                       </div>
  //                       <button class="game-back-btn" id="back-to-subject-options" data-subject="${subject}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Back to Options</button>
  //                   </section>
  //               `;
  // };

  // const renderPyqSelection = (subject, branch, year, semester) => {
  //   dynamicContent.innerHTML = `
  //                   <section class="pyq-selection-section section">
  //                       <h2>${subject} - PYQ</h2>
  //                       <div class="pyq-options-container" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem;">
  //                           <div class="card mid-sem-option" data-type="pyq" data-term="mid" data-subject="${subject}" data-branch="${branch}" data-year="${year}" data-semester="${semester}" style="padding: 2rem; font-size: 1.5rem;">
  //                               Mid-Sem
  //                           </div>
  //                           <div class="card end-sem-option" data-type="pyq" data-term="end" data-subject="${subject}" data-branch="${branch}" data-year="${year}" data-semester="${semester}" style="padding: 2rem; font-size: 1.5rem;">
  //                               End-Sem
  //                           </div>
  //                       </div>
  //                       <button class="game-back-btn" id="back-to-subject-options" data-subject="${subject}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Back to Options</button>
  //                   </section>
  //               `;
  // };

  const renderPyqViewer = (subject, term, addToHistory = true) => {
    if (addToHistory) {
      history.pushState(
        { page: "pyq-view", subject: subject, term: term },
        "",
        `#pyq/${subject.replace(/ /g, "-")}/${term}`
      );
    }
    // ... leave the rest of the function exactly as it is ...
    const notesContent = `
    <h2>${subject} - PYQs</h2>
    <div class="card">
      <h3>Previous Year Questions</h3>
      <p>This is a placeholder for the PYQs. Replace this with Google Drive links per subject.</p>
      <a href="https://drive.google.com/drive/folders/your_subject_pyq_link" target="_blank">View PYQs</a>
    </div>
  `;

    dynamicContent.innerHTML = `
    <section class="notes-viewer section">
      ${notesContent}
      <button class="game-back-btn" id="back-to-subject-options" 
              data-subject="${subject}">Back to Options</button>
    </section>
  `;
  };

  const renderUnitViewer = (subject, type, unit) => {
    const notesContent = `
                    <h2>${subject} - ${type.toUpperCase()} | Unit ${unit}</h2>
                    <div class="card">
                        <h3>Example Content for Unit ${unit}</h3>
                        <p>This is a placeholder for the notes and resources. In a real-world application, this content would be fetched dynamically from a database. This is a dummy example to show how the notes would be displayed.</p>
                        <p>This section can include text, images, and other media relevant to the unit.</p>
                        <a href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" target="_blank">View as PDF</a>
                    </div>
                `;
    dynamicContent.innerHTML = `
                    <section class="notes-viewer section">
                        ${notesContent}
                         <button class="game-back-btn" id="back-to-unit-selection" data-subject="${subject}" data-type="${type}">Back to Units</button>
                    </section>
                `;
  };

  // Helper functions for games and notes
  const loadNotes = () => {
    const notesArea = document.getElementById("notes-area");
    const saveNoteBtn = document.getElementById("save-note-btn");
    const savePdfBtn = document.getElementById("save-pdf-btn");
    const savedNotesContainer = document.getElementById(
      "saved-notes-container"
    );

    const savedNotes = JSON.parse(
      localStorage.getItem("gdgoenka_saved_notes") || "[]"
    );

    savedNotesContainer.innerHTML = "";
    savedNotes.forEach((note, index) => {
      const noteElement = document.createElement("div");
      noteElement.classList.add("saved-note");
      noteElement.innerHTML = `
                        <div>
                            <p>${note.text}</p>
                            <div class="note-date">${new Date(
                              note.date
                            ).toLocaleString()}</div>
                        </div>
                        <button class="remove-note-btn" data-index="${index}">Remove</button>
                    `;
      savedNotesContainer.appendChild(noteElement);
    });

    if (saveNoteBtn) {
      saveNoteBtn.addEventListener("click", () => {
        const noteContent = notesArea.value.trim();
        if (noteContent) {
          const newNote = {
            text: noteContent,
            date: new Date().toISOString(),
          };
          savedNotes.push(newNote);
          localStorage.setItem(
            "gdgoenka_saved_notes",
            JSON.stringify(savedNotes)
          );
          notesArea.value = "";
          loadNotes(); // Reload notes to show the new one
        }
      });
    }

    if (savePdfBtn) {
      savePdfBtn.addEventListener("click", () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        const notesContent = document.getElementById("notes-area").value;
        if (notesContent) {
          doc.text(notesContent, 10, 10);
          doc.save("my-notes.pdf");
        } else {
          alert("Please write some notes to save as PDF.");
        }
      });
    }

    document.querySelectorAll(".remove-note-btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        savedNotes.splice(index, 1);
        localStorage.setItem("gdgoenka_saved_notes", JSON.stringify(savedNotes));
        loadNotes();
      });
    });
  };

  const setupCalculator = () => {
    const tableBody = document.getElementById("subjects-table-body");
    const addSubjectBtn = document.getElementById("add-subject-btn");
    const calculateBtn = document.getElementById("calculate-btn");
    const saveSubjectsBtn = document.getElementById("save-subjects-btn");
    const cgpaResultDiv = document.getElementById("cgpa-result");
    const semesterSelect = document.getElementById("semester-select");

    const semesters = Array.from({ length: 8 }, (_, i) => `Semester ${i + 1}`);
    semesters.forEach((sem) => {
      const option = document.createElement("option");
      option.value = sem;
      option.textContent = sem;
      semesterSelect.appendChild(option);
    });

    let currentSemester = semesterSelect.value;

    const loadSubjects = (semester) => {
      const savedSubjects = JSON.parse(
        localStorage.getItem(`cgpa_${semester}`) || "[]"
      );
      tableBody.innerHTML = "";
      if (savedSubjects.length > 0) {
        savedSubjects.forEach((sub) =>
          addSubjectRow(sub.name, sub.credits, sub.marks)
        );
      } else {
        addSubjectRow();
      }
    };

    const saveSubjects = () => {
      const rows = document.querySelectorAll("#subjects-table-body tr");
      const subjectsToSave = [];
      rows.forEach((row) => {
        const subjectName = row.querySelector('input[type="text"]').value;
        const credits = row.querySelector(".credits-input").value;
        const marks = row.querySelector(".marks-input").value;
        subjectsToSave.push({
          name: subjectName,
          credits: credits,
          marks: marks,
        });
      });
      localStorage.setItem(
        `cgpa_${currentSemester}`,
        JSON.stringify(subjectsToSave)
      );
      alert("Subjects saved successfully!");
    };

    semesterSelect.addEventListener("change", (e) => {
      currentSemester = e.target.value;
      loadSubjects(currentSemester);
    });

    loadSubjects(currentSemester);

    addSubjectBtn.addEventListener("click", () => {
      addSubjectRow();
    });

    calculateBtn.addEventListener("click", () => {
      const rows = document.querySelectorAll("#subjects-table-body tr");
      let totalCredits = 0;
      let totalGradePoints = 0;
      let isValid = true;

      rows.forEach((row) => {
        const creditsInput = row.querySelector(".credits-input");
        const marksInput = row.querySelector(".marks-input");

        const credits = parseFloat(creditsInput.value);
        const marks = parseFloat(marksInput.value);

        if (
          isNaN(credits) ||
          isNaN(marks) ||
          credits < 0 ||
          marks < 0 ||
          marks > 100
        ) {
          isValid = false;
          alert("Please enter valid numbers for credits and marks (0-100).");
          return;
        }

        const gpaPoint = getGpaPoint(marks);
        totalCredits += credits;
        totalGradePoints += credits * gpaPoint;
      });

      if (isValid && totalCredits > 0) {
        const cgpa = totalGradePoints / totalCredits;
        cgpaResultDiv.innerHTML = `Your CGPA is: <strong>${cgpa.toFixed(
          2
        )}</strong>`;
      } else if (isValid) {
        cgpaResultDiv.innerHTML = `Please add at least one subject to calculate.`;
      } else {
        cgpaResultDiv.innerHTML = "";
      }
    });

    saveSubjectsBtn.addEventListener("click", saveSubjects);
  };

  const addSubjectRow = (name = "", credits = 0, marks = 0) => {
    const tableBody = document.getElementById("subjects-table-body");
    const row = document.createElement("tr");
    row.innerHTML = `
                    <td><input type="text" value="${name}" placeholder="Subject Name"></td>
                    <td><input type="number" class="credits-input" value="${credits}" min="0"></td>
                    <td><input type="number" class="marks-input" value="${marks}" min="0" max="100"></td>
                    <td><button class="remove-subject-btn">Remove</button></td>
                `;
    tableBody.appendChild(row);

    // Add event listener for the new remove button
    row.querySelector(".remove-subject-btn").addEventListener("click", (e) => {
      e.target.closest("tr").remove();
    });
  };

  const getGpaPoint = (marks) => {
    if (marks >= 90) return 10;
    else if (marks >= 80) return 9;
    else if (marks >= 70) return 8;
    else if (marks >= 60) return 7;
    else if (marks >= 50) return 6;
    else return 0;
  };
  // --- Roadmap Data (Updated with PDFs & New Fields) ---
  const roadmapData = {
    fullstack: {
      title: "Full Stack Development",
      icon: "fas fa-layer-group",
      pdf: "https://roadmap.sh/pdfs/roadmaps/full-stack.pdf", // REPLACE THIS
    },
    appdev: {
      title: "App Development",
      icon: "fas fa-mobile-alt",
      pdf: "https://roadmap.sh/pdfs/roadmaps/android.pdf", // REPLACE THIS
    },
    arvr: {
      title: "AR / VR",
      icon: "fas fa-vr-cardboard",
      pdf: "https://github.com/Priyanshu-CODERX/extended-reality-roadmap", // REPLACE THIS
    },
    dsa: {
      title: "DSA & CP",
      icon: "fas fa-brain",
      pdf: "https://roadmap.sh/r/embed?id=674df7fb5039431075164c67", // REPLACE THIS
    },
    aiml: {
      title: "Machine Learning",
      icon: "fas fa-robot",
      pdf: "https://roadmap.sh/r/ml-engineer-3dqvu", // REPLACE THIS
    },
    "data-science": {
      title: "Data Science",
      icon: "fas fa-chart-pie",
      pdf: "https://roadmap.sh/pdfs/roadmaps/ai-data-scientist.pdf", // REPLACE THIS
    },
  };
  const societiesData = [
    {
      name: "Open Access E-Resources",
      category: "Academic",
      type: "Library & Research",
      desc: "Official open access journals, books, repositories, and scholarly material curated by the university library.",
      link: BRAND.resourcesUrl,
      icon: "fas fa-book-open",
    },
    {
      name: "Student Handbook",
      category: "Academic",
      type: "Calendar & Policies",
      desc: "The handbook includes the academic calendar, regulations, student services, and key deadlines for the session.",
      link: BRAND.handbookUrl,
      icon: "fas fa-file-lines",
    },
    {
      name: "Campus Life",
      category: "Campus",
      type: "Clubs & Societies",
      desc: "Explore student life, clubs, societies, sports, culture, and the wider on-campus experience at GD Goenka University.",
      link: BRAND.campusLifeUrl,
      icon: "fas fa-users",
    },
    {
      name: "Events & Celebrations",
      category: "Campus",
      type: "Festivals & Highlights",
      desc: "Follow official university events, annual celebrations, and flagship campus activities such as Acceleron.",
      link: BRAND.eventsUrl,
      icon: "fas fa-calendar-days",
    },
    {
      name: "Entrepreneurship Club",
      category: "Innovation",
      type: "Startups & Ideation",
      desc: "A university-backed space for innovation, student ventures, ideation sessions, and entrepreneurial exposure.",
      link: BRAND.entrepreneurshipUrl,
      icon: "fas fa-lightbulb",
    },
    {
      name: "Wellbeing",
      category: "Wellness",
      type: "Support & Care",
      desc: "Access official wellbeing resources designed around student support, health, and a safer campus experience.",
      link: BRAND.wellbeingUrl,
      icon: "fas fa-heart-pulse",
    },
    {
      name: "Admissions Portal",
      category: "Official",
      type: "Programmes & Apply",
      desc: "View current admissions information, programme listings, and the official application portal.",
      link: BRAND.applyUrl,
      icon: "fas fa-graduation-cap",
    },
    {
      name: "Contact University",
      category: "Official",
      type: "Help Desk",
      desc: "Official contact page for admissions, support, and general university enquiries.",
      link: BRAND.contactUrl,
      icon: "fas fa-phone-volume",
    },
  ];
  // --- 2. Render Societies Function (Sorted List) ---
  const renderSocieties = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "societies" }, "", "#societies");
    }

    // 1. Sort the Data: Technical -> Cultural -> Media -> Literary -> Sports
    const sortOrder = ["Academic", "Campus", "Innovation", "Wellness", "Official"];

    // Create a sorted copy of the data
    const sortedSocieties = [...societiesData].sort((a, b) => {
      return sortOrder.indexOf(a.category) - sortOrder.indexOf(b.category);
    });

    // 2. Generate One Single List of Cards
    const societyCardsHtml = sortedSocieties
      .map(
        (soc) => `
    <div class="society-card">
        <div class="society-logo society-icon" aria-hidden="true"><i class="${soc.icon}"></i></div>
        <h3>${soc.name}</h3>
        <span class="society-type">${soc.type}</span>
        <p>${soc.desc}</p>
        <a href="${soc.link}" target="_blank" class="society-link-btn">
            <i class="fas fa-arrow-up-right-from-square"></i> Open Link
        </a>
    </div>
  `
      )
      .join("");

    // 3. Render
    dynamicContent.innerHTML = `
    <section class="section">
        <h2>Campus Communities</h2>
        
        <div id="search-container" style="max-width: 500px; margin: 0 auto 3rem auto;">
            <input type="text" id="society-search-bar" 
                   placeholder="Search official links by name or category..." 
                   style="width: 100%; padding: 1rem; border-radius: 5px; border: 1px solid #444; background-color: #2a2a2a; color: #e0e0e0; font-size: 1.1rem;">
        </div>
        
        <div class="societies-container">
            ${societyCardsHtml}
        </div>
    </section>
  `;

    // 4. Search Functionality
    const searchInput = document.getElementById("society-search-bar");
    searchInput.addEventListener("keyup", (e) => {
      const term = e.target.value.toLowerCase();
      const cards = document.querySelectorAll(".society-card");

      cards.forEach((card) => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const type = card
          .querySelector(".society-type")
          .textContent.toLowerCase();

        if (name.includes(term) || type.includes(term)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  };
  // Game Logic
  const renderGames = (addToHistory = true) => {
    if (addToHistory) history.pushState({ page: "games" }, "", "#games");
    // ... rest of code ...
    dynamicContent.innerHTML = `
                    <section class="games-section section">
                        <h2>Games</h2>
                        <div class="games-container">
                            <div class="game-card" data-game="tic-tac-toe">
                                <i class="fas fa-times-circle"></i>
                                <span>Tic-Tac-Toe</span>
                            </div>
                            <div class="game-card" data-game="memory">
                                <i class="fas fa-brain"></i>
                                <span>Memory</span>
                            </div>
                            <div class="game-card" data-game="puzzle">
                                <i class="fas fa-puzzle-piece"></i>
                                <span>Puzzle</span>
                            </div>
                            <div class="game-card" data-game="pong">
                                <i class="fas fa-table-tennis"></i>
                                <span>Pong</span>
                            </div>
                            <div class="game-card" data-game="coding">
                                <i class="fas fa-code"></i>
                                <span>Mini Coding Games</span>
                            </div>
                        </div>
                    </section>
                `;
  };

  const renderTicTacToe = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "tictactoe" }, "", "#game/tictactoe");
    }
    // ... leave the rest of the function exactly as it is ...
    dynamicContent.innerHTML = `
                    <section class="game-section section">
                        <h2>Tic-Tac-Toe</h2>
                        <div class="game-container">
                            <div class="game-board" id="tictactoe-board">
                                ${Array(9)
                                  .fill()
                                  .map(
                                    (_, i) =>
                                      `<div class="game-cell" data-index="${i}"></div>`
                                  )
                                  .join("")}
                            </div>
                            <div class="game-message" id="tictactoe-message">Player X's turn</div>
                            <button class="game-reset-btn" id="tictactoe-reset">Reset</button>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;
    let board = ["", "", "", "", "", "", "", "", ""];
    let currentPlayer = "X";
    let isGameActive = true;
    const messageEl = document.getElementById("tictactoe-message");
    const cells = document.querySelectorAll("#tictactoe-board .game-cell");
    const winningConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    const handleCellClick = (e) => {
      const cell = e.target;
      const index = cell.dataset.index;
      if (board[index] !== "" || !isGameActive) return;
      board[index] = currentPlayer;
      cell.innerHTML = currentPlayer;
      cell.style.color = currentPlayer === "X" ? "#7a1f38" : "#d4a83f";
      checkResult();
    };

    const checkResult = () => {
      let roundWon = false;
      for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        let a = board[winCondition[0]];
        let b = board[winCondition[1]];
        let c = board[winCondition[2]];
        if (a === "" || b === "" || c === "") continue;
        if (a === b && b === c) {
          roundWon = true;
          break;
        }
      }

      if (roundWon) {
        messageEl.innerHTML = `Player ${currentPlayer} has won!`;
        isGameActive = false;
        return;
      }
      if (!board.includes("")) {
        messageEl.innerHTML = `Game ended in a draw!`;
        isGameActive = false;
        return;
      }
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      messageEl.innerHTML = `Player ${currentPlayer}'s turn`;
    };

    document.getElementById("tictactoe-reset").addEventListener("click", () => {
      board = ["", "", "", "", "", "", "", "", ""];
      isGameActive = true;
      currentPlayer = "X";
      messageEl.innerHTML = `Player X's turn`;
      cells.forEach((cell) => (cell.innerHTML = ""));
    });

    cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
  };

  const renderMemoryGame = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "memory" }, "", "#game/memory");
    }
    // ... leave the rest of the function exactly as it is ...
    dynamicContent.innerHTML = `
                    <section class="game-section section">
                        <h2>Memory Game</h2>
                        <div class="game-container">
                            <div class="memory-grid" id="memory-grid"></div>
                            <div class="game-message" id="memory-message">Find the matching pairs!</div>
                            <button class="game-reset-btn" id="memory-reset">Reset</button>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;
    const pairs = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const gameCards = [...pairs, ...pairs];
    let shuffledCards = gameCards.sort(() => 0.5 - Math.random());
    let firstCard = null;
    let secondCard = null;
    let lockBoard = true;
    let matchesFound = 0;
    const grid = document.getElementById("memory-grid");
    const messageEl = document.getElementById("memory-message");

    shuffledCards.forEach((value) => {
      const cardElement = document.createElement("div");
      cardElement.classList.add("memory-card", "flipped");
      cardElement.innerHTML = `<div class="back" style="background-color: #d4a83f;"></div><div class="front">${value}</div>`;
      grid.appendChild(cardElement);
    });

    setTimeout(() => {
      document
        .querySelectorAll(".memory-card")
        .forEach((card) => card.classList.remove("flipped"));
      lockBoard = false;
      messageEl.textContent = "Start playing!";
    }, 2000);

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".memory-card");
      if (!card || lockBoard) return;
      card.classList.add("flipped");

      if (!firstCard) {
        firstCard = card;
        return;
      }
      secondCard = card;
      checkForMatch();
    });

    function checkForMatch() {
      lockBoard = true;
      const isMatch =
        firstCard.querySelector(".front").textContent ===
        secondCard.querySelector(".front").textContent;
      if (isMatch) {
        disableCards();
      } else {
        unflipCards();
      }
    }

    function disableCards() {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      firstCard = null;
      secondCard = null;
      lockBoard = false;
      matchesFound++;
      if (matchesFound === gameCards.length / 2) {
        messageEl.textContent = "You won! You found all the pairs!";
      }
    }

    function unflipCards() {
      setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        firstCard = null;
        secondCard = null;
        lockBoard = false;
      }, 1000);
    }

    document
      .getElementById("memory-reset")
      .addEventListener("click", renderMemoryGame);
  };

  const renderPuzzleGame = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "puzzle" }, "", "#game/puzzle");
    }
    // ... leave the rest of the function exactly as it is ...
    dynamicContent.innerHTML = `
                    <section class="game-section section">
                        <h2>Puzzle Game</h2>
                        <div class="game-container">
                            <div class="puzzle-board" id="puzzle-board"></div>
                            <div class="game-message" id="puzzle-message">Arrange the tiles in the correct order!</div>
                            <button class="game-reset-btn" id="puzzle-reset">Reset</button>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;
    const board = document.getElementById("puzzle-board");
    const messageEl = document.getElementById("puzzle-message");
    let puzzle = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    let emptyIndex = 8;

    function drawBoard() {
      board.innerHTML = "";
      puzzle.forEach((num, index) => {
        const cell = document.createElement("div");
        cell.classList.add("puzzle-cell");
        if (num === 0) {
          cell.classList.add("empty");
          emptyIndex = index;
        } else {
          cell.textContent = num;
          cell.addEventListener("click", () => moveTile(index));
        }
        board.appendChild(cell);
      });
    }

    function isSolvable(arr) {
      let inversions = 0;
      for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
          if (arr[i] && arr[j] && arr[i] > arr[j]) {
            inversions++;
          }
        }
      }
      return inversions % 2 === 0;
    }

    function shuffleBoard() {
      do {
        puzzle = puzzle.sort(() => Math.random() - 0.5);
      } while (!isSolvable(puzzle));
      drawBoard();
    }

    function moveTile(index) {
      const row = Math.floor(index / 3);
      const col = index % 3;
      const emptyRow = Math.floor(emptyIndex / 3);
      const emptyCol = emptyIndex % 3;

      if (
        (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
        (Math.abs(col - emptyCol) === 1 && row === emptyRow)
      ) {
        [puzzle[index], puzzle[emptyIndex]] = [
          puzzle[emptyIndex],
          puzzle[index],
        ];
        drawBoard();
        checkWin();
      }
    }

    function checkWin() {
      const winState = [1, 2, 3, 4, 5, 6, 7, 8, 0];
      if (JSON.stringify(puzzle) === JSON.stringify(winState)) {
        messageEl.textContent = "You won!";
      }
    }

    document
      .getElementById("puzzle-reset")
      .addEventListener("click", shuffleBoard);

    shuffleBoard();
  };

  const renderPongGame = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "pong" }, "", "#game/pong");
    }
    // ... leave the rest of the function exactly as it is ...
    dynamicContent.innerHTML = `
                    <section class="game-section section">
                        <h2>Pong</h2>
                        <div class="game-container">
                            <canvas id="pong-canvas" width="600" height="400"></canvas>
                            <div class="game-message" id="pong-message">Use W/S or Up/Down to move, press Space to start</div>
                            <button class="game-reset-btn" id="pong-reset">Reset</button>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;

    const canvas = document.getElementById("pong-canvas");
    const ctx = canvas.getContext("2d");
    let gameStarted = false;
    let player1Score = 0;
    let player2Score = 0;

    const ball = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      radius: 10,
      velocityX: 5,
      velocityY: 5,
      speed: 7,
      color: "#fff",
    };

    const user = {
      x: 0,
      y: canvas.height / 2 - 50,
      width: 10,
      height: 100,
      score: 0,
      color: "#7a1f38",
      dy: 0, // for keyboard movement
    };

    const com = {
      x: canvas.width - 10,
      y: canvas.height / 2 - 50,
      width: 10,
      height: 100,
      score: 0,
      color: "#d4a83f",
    };

    let animationFrameId = null;
    const maxScore = 10;

    const stopGame = (winner) => {
      cancelAnimationFrame(animationFrameId);
      document.getElementById(
        "pong-message"
      ).textContent = `${winner} wins! Game Over.`;
      document.getElementById("pong-message").style.display = "block";
      gameStarted = false;
    };

    function drawRect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }

    function drawCircle(x, y, r, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2, false);
      ctx.closePath();
      ctx.fill();
    }

    function drawText(text, x, y, color) {
      ctx.fillStyle = color;
      ctx.font = "75px Arial";
      ctx.fillText(text, x, y);
    }

    function drawNet() {
      for (let i = 0; i <= canvas.height; i += 15) {
        drawRect(canvas.width / 2 - 1, i, 2, 10, "#e0e0e0");
      }
    }

    function resetBall() {
      ball.x = canvas.width / 2;
      ball.y = canvas.height / 2;
      ball.speed = 7;
      ball.velocityX = -ball.velocityX;
    }

    // Keyboard and mouse controls
    document.addEventListener("keydown", (e) => {
      if (e.key === "w" || e.key === "W" || e.key === "ArrowUp") user.dy = -5;
      else if (e.key === "s" || e.key === "S" || e.key === "ArrowDown")
        user.dy = 5;
      else if (e.key === " " && !gameStarted) {
        gameStarted = true;
        document.getElementById("pong-message").style.display = "none";
      }
    });

    document.addEventListener("keyup", (e) => {
      if (
        e.key === "w" ||
        e.key === "W" ||
        e.key === "s" ||
        e.key === "S" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown"
      ) {
        user.dy = 0;
      }
    });

    function collision(b, p) {
      p.top = p.y;
      p.bottom = p.y + p.height;
      p.left = p.x;
      p.right = p.x + p.width;

      b.top = b.y - b.radius;
      b.bottom = b.y + b.radius;
      b.left = b.x - b.radius;
      b.right = b.x + b.radius;

      return (
        p.left < b.right &&
        p.top < b.bottom &&
        p.right > b.left &&
        p.bottom > b.top
      );
    }

    function update() {
      if (!gameStarted) return;

      user.y += user.dy;
      user.y = Math.max(0, Math.min(canvas.height - user.height, user.y));

      ball.x += ball.velocityX;
      ball.y += ball.velocityY;

      let comLevel = 0.1;
      com.y += (ball.y - (com.y + com.height / 2)) * comLevel;

      if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.velocityY = -ball.velocityY;
      }

      let player = ball.x < canvas.width / 2 ? user : com;
      if (collision(ball, player)) {
        let collidePoint = ball.y - (player.y + player.height / 2);
        collidePoint = collidePoint / (player.height / 2);

        let angleRad = (Math.PI / 4) * collidePoint;
        let direction = ball.x < canvas.width / 2 ? 1 : -1;
        ball.velocityX = direction * ball.speed * Math.cos(angleRad);
        ball.velocityY = ball.speed * Math.sin(angleRad);
        ball.speed += 0.5;
      }

      if (ball.x - ball.radius < 0) {
        com.score++;
        resetBall();
        if (com.score >= maxScore) stopGame("Computer");
      } else if (ball.x + ball.radius > canvas.width) {
        user.score++;
        resetBall();
        if (user.score >= maxScore) stopGame("You");
      }
    }

    function render() {
      drawRect(0, 0, canvas.width, canvas.height, "#000");
      drawNet();
      drawText(user.score, canvas.width / 4, canvas.height / 5, "#e0e0e0");
      drawText(com.score, (3 * canvas.width) / 4, canvas.height / 5, "#e0e0e0");
      drawRect(user.x, user.y, user.width, user.height, user.color);
      drawRect(com.x, com.y, com.width, com.height, com.color);
      drawCircle(ball.x, ball.y, ball.radius, ball.color);
    }

    function gameLoop() {
      update();
      render();
      animationFrameId = requestAnimationFrame(gameLoop);
    }

    document.getElementById("pong-reset").addEventListener("click", () => {
      user.score = 0;
      com.score = 0;
      gameStarted = false;
      document.getElementById("pong-message").textContent =
        "Use W/S or Up/Down to move, press Space to start";
      document.getElementById("pong-message").style.display = "block";
      resetBall();
    });

    gameLoop();
  };

  const renderCodingGame = (level = null, addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "coding" }, "", "#game/coding");
    }
    // ... leave the rest of the function exactly as it is ...
    dynamicContent.innerHTML = `
                    <section class="coding-game-section section">
                        <h2>Mini Coding Games</h2>
                        <div class="card coding-game-container">
                            <div class="coding-options">
                                <div class="coding-difficulty-card easy-box" data-level="easy">
                                    <div class="front">Easy</div>
                                    <div class="back">Basic string and array manipulation.</div>
                                </div>
                                <div class="coding-difficulty-card medium-box" data-level="medium">
                                    <div class="front">Medium</div>
                                    <div class="back">Algorithms, data structures, and logic.</div>
                                </div>
                                <div class="coding-difficulty-card hard-box" data-level="hard">
                                    <div class="front">Hard</div>
                                    <div class="back">Advanced graph and tree problems.</div>
                                </div>
                            </div>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;

    const difficultyCards = document.querySelectorAll(
      ".coding-difficulty-card"
    );
    difficultyCards.forEach((card) => {
      card.addEventListener("click", () => {
        const level = card.dataset.level;
        renderCodingQuestions(level);
      });
      card.addEventListener("mouseenter", () => card.classList.add("flipped"));
      card.addEventListener("mouseleave", () =>
        card.classList.remove("flipped")
      );
    });
  };

  const renderCodingQuestions = (level, addToHistory = true) => {
    if (addToHistory) {
      history.pushState(
        { page: "coding-questions", level: level },
        "",
        `#game/coding/${level}`
      );
    }
    // ... leave the rest of the function exactly as it is ...
    dynamicContent.innerHTML = `
                    <section class="coding-game-section section">
                        <h2>${
                          level.charAt(0).toUpperCase() + level.slice(1)
                        } Questions</h2>
                        <div class="card coding-editor-container">
                            <div class="question-list-container">
                                <h3 id="question-text">Select a question to begin.</h3>
                                <ul class="question-list" id="question-list">
                                    ${dsaQuestions[level]
                                      .map(
                                        (q, index) =>
                                          `<li data-q-level="${level}" data-q-index="${index}">${q.q}</li>`
                                      )
                                      .join("")}
                                </ul>
                            </div>
                            <textarea id="code-editor" placeholder="Write your JavaScript code here..."></textarea>
                            <button id="run-code-btn" class="add-subject-btn">Run Code</button>
                            <pre id="coding-output"></pre>
                        </div>
                        <button class="game-back-btn" id="game-back-btn">Back to Mini Games</button>
                    </section>
                `;

    document.getElementById("code-editor").value = initialEditorCode;

    document.querySelectorAll(".question-list li").forEach((item) => {
      item.addEventListener("click", () => {
        const index = item.dataset.qIndex;
        const question = dsaQuestions[level][index];
        document.getElementById("question-text").textContent = question.q;
        document.getElementById("code-editor").value = initialEditorCode;
      });
    });

    document.getElementById("run-code-btn").addEventListener("click", () => {
      const code = document.getElementById("code-editor").value;
      const outputEl = document.getElementById("coding-output");
      try {
        const runCode = new Function("console", code);
        let consoleOutput = "";
        const fakeConsole = {
          log: (...args) => {
            consoleOutput += args.join(" ") + "\n";
          },
        };
        runCode(fakeConsole);
        outputEl.textContent = consoleOutput;
        outputEl.style.color = "#e0e0e0";
      } catch (error) {
        outputEl.textContent = `Error: ${error.message}`;
        outputEl.style.color = "red";
      }
    });

    document.getElementById("game-back-btn").addEventListener("click", (e) => {
      e.preventDefault();
      renderCodingGame();
    });
  };

  // Event listeners for navigation links
  // Event listeners for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = e.target.id;
      if (id === "home-link") renderHome();
      else if (id === "resources-link") renderResources();
      else if (id === "societies-link")
        renderSocieties(); // <--- UPDATED THIS LINE
      else if (id === "notes-link") renderPerformance();
      else if (id === "about-us-link") renderAboutUs();
      else if (id === "events-link") renderEventCalendar();
      else if (id === "pomodoro-link") renderPomodoro();
    });
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      // Uncheck the checkbox to close the menu
      document.querySelector(".menu-toggle").checked = false;
    });
  });

  logo.addEventListener("click", renderHome);

  // Event delegation for dynamically added elements
  document.addEventListener("click", (e) => {
    if (e.target.closest(".branch-card")) {
      const branchCard = e.target.closest(".branch-card");
      const branchId = branchCard.dataset.branch;
      renderBranchYears(branchId);
    } else if (e.target.closest(".year-card")) {
      const yearCard = e.target.closest(".year-card");
      const branchId = yearCard.dataset.branch;
      const year = yearCard.dataset.year;
      renderYearSemesters(branchId, year);
    } else if (e.target.closest(".semester-card")) {
      const semesterCard = e.target.closest(".semester-card");
      const branchId = semesterCard.dataset.branch;
      const year = semesterCard.dataset.year;
      const semester = semesterCard.dataset.semester;
      renderSemesterSubjects(branchId, year, semester);
    } else if (e.target.closest(".subject-box")) {
      const subjectBox = e.target.closest(".subject-box");
      const subject = subjectBox.dataset.subject;
      const branch = subjectBox.dataset.branch;
      const year = subjectBox.dataset.year;
      const semester = subjectBox.dataset.semester;
      renderSubjectOptions(subject, branch, year, semester);
    } else if (e.target.closest(".notes-option")) {
      const option = e.target.closest(".notes-option");
      const subject = option.dataset.subject;
      const type = option.dataset.type;
      const branch = option.dataset.branch;
      const year = option.dataset.year;
      const semester = option.dataset.semester;
      renderUnitSelection(subject, type, branch, year, semester);
    } else if (e.target.closest(".pyq-option")) {
      const option = e.target.closest(".pyq-option");
      const subject = option.dataset.subject;
      const type = option.dataset.type;
      const branch = option.dataset.branch;
      const year = option.dataset.year;
      const semester = option.dataset.semester;
      renderPyqSelection(subject, branch, year, semester);
    } else if (e.target.closest(".mid-sem-option")) {
      const option = e.target.closest(".mid-sem-option");
      const subject = option.dataset.subject;
      const term = option.dataset.term;
      renderPyqViewer(subject, term);
    } else if (e.target.closest(".end-sem-option")) {
      const option = e.target.closest(".end-sem-option");
      const subject = option.dataset.subject;
      const term = option.dataset.term;
      renderPyqViewer(subject, term);
    } else if (e.target.closest(".unit-list li")) {
      const unitItem = e.target.closest(".unit-list li");
      const unit = unitItem.dataset.unit;
      const subject = unitItem.dataset.subject;
      const type = unitItem.dataset.type;
      const branch = unitItem.dataset.branch;
      const year = unitItem.dataset.year;
      const semester = unitItem.dataset.semester;
      renderUnitViewer(subject, type, unit, branch, year, semester);
    } else if (e.target.closest(".game-card")) {
      const gameCard = e.target.closest(".game-card");
      const gameType = gameCard.dataset.game;
      if (gameType === "tic-tac-toe") {
        renderTicTacToe();
      } else if (gameType === "memory") {
        renderMemoryGame();
      } else if (gameType === "puzzle") {
        renderPuzzleGame();
      } else if (gameType === "pong") {
        renderPongGame();
      } else if (gameType === "coding") {
        renderCodingGame();
      }
    } else if (e.target.id === "game-back-btn") {
      renderGames();
    } else if (e.target.id === "back-to-subjects") {
      const btn = e.target;
      const branchId = btn.dataset.branch;
      const year = btn.dataset.year;
      const semester = btn.dataset.semester;
      renderSemesterSubjects(branchId, year, semester);
    } else if (e.target.closest(".roadmap-card")) {
      const card = e.target.closest(".roadmap-card");
      const key = card.dataset.roadmap;
      // Open PDF directly
      const pdfUrl = roadmapData[key].pdf;
      if (pdfUrl) {
        window.open(pdfUrl, "_blank");
      } else {
        alert("Roadmap PDF coming soon!");
      }
    } else if (e.target.id === "back-to-semesters") {
      const btn = e.target;
      const branchId = btn.dataset.branch;
      const year = btn.dataset.year;
      renderYearSemesters(branchId, year);
    } else if (e.target.id === "back-to-subject-options") {
      const btn = e.target;
      const subject = btn.dataset.subject;
      const branch = btn.dataset.branch;
      const year = btn.dataset.year;
      const semester = btn.dataset.semester;
      renderSubjectOptions(subject, branch, year, semester);
    } else if (e.target.id === "back-to-pyq-options") {
      const btn = e.target;
      const subject = btn.dataset.subject;
      const branch = btn.dataset.branch;
      const year = btn.dataset.year;
      const semester = btn.dataset.semester;
      renderSubjectOptions(subject, branch, year, semester);
    } else if (e.target.id === "back-to-unit-selection") {
      const btn = e.target;
      const subject = btn.dataset.subject;
      const type = btn.dataset.type;
      const branch = btn.dataset.branch;
      const year = btn.dataset.year;
      const semester = btn.dataset.semester;
      renderUnitViewer(subject, type, unit, branch, year, semester);
    } else if (e.target.closest(".roadmap-card")) {
      const card = e.target.closest(".roadmap-card");
      const key = card.dataset.roadmap;
      renderRoadmapDetails(key);
    }
  });

  // function
  function loadSection(sectionId) {
    const navLink = document.getElementById(sectionId);
    if (navLink) {
      navLink.click(); // trigger the same action as navbar
    } else {
      console.error("Section not found:", sectionId);
    }
  }

  // POMODORO

  const renderPomodoro = (addToHistory = true) => {
    if (addToHistory) {
      history.pushState({ page: "pomodoro" }, "", "#pomodoro");
    }
    // ... leave the rest of the function exactly as it is ...
    dynamicContent.innerHTML = `
    <section class="pomodoro-section">
      <h1>Pomodoro Timer</h1>
      <p>Boost your focus with the Pomodoro Technique.</p>

      <div class="pomodoro-card">
        <!-- Session Buttons -->
        <div class="session-selector">
          <button id="pomodoro-button" class="session-selector-button active">Pomodoro</button>
          <button id="short-break-button" class="session-selector-button">Short Break</button>
          <button id="long-break-button" class="session-selector-button">Long Break</button>
        </div>

        <!-- Timer Display -->
        <div id="timer-display" class="timer-display">25:00</div>

        <!-- Controls -->
        <div class="control-buttons">
          <button id="start-button" class="control-button">Start</button>
          <button id="pause-button" class="control-button hidden">Pause</button>
          <button id="reset-button" class="control-button">Reset</button>
        </div>

        <!-- Music Controls -->
        <div class="music-section">
          <h3>Focus Music</h3>
          
          <!-- Music Mode Selector -->
          <div class="music-modes">
            <button id="lofi-mode" class="music-mode-button active">Lofi</button>
            <button id="chill-mode" class="music-mode-button">Chill</button>
            <button id="rainy-mode" class="music-mode-button">Rainy Day</button>
          </div>
          <audio id="audio-player"></audio>
          <button id="play-pause-btn">Play</button>
        </div>
      </div>
    </section>
  `;

    // ================= Timer Logic =================
    const timerDisplay = document.getElementById("timer-display");
    const startButton = document.getElementById("start-button");
    const pauseButton = document.getElementById("pause-button");
    const resetButton = document.getElementById("reset-button");
    const pomodoroButton = document.getElementById("pomodoro-button");
    const shortBreakButton = document.getElementById("short-break-button");
    const longBreakButton = document.getElementById("long-break-button");

    const WORK_DURATION = 25 * 60;
    const SHORT_BREAK_DURATION = 5 * 60;
    const LONG_BREAK_DURATION = 15 * 60;

    let currentTime = WORK_DURATION;
    let timer = null;
    let isPaused = false;

    function formatTime(seconds) {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${String(minutes).padStart(2, "0")}:${String(
        remainingSeconds
      ).padStart(2, "0")}`;
    }

    function updateTimerDisplay() {
      timerDisplay.textContent = formatTime(currentTime);
    }

    function startTimer() {
      startButton.classList.add("hidden");
      pauseButton.classList.remove("hidden");
      timer = setInterval(() => {
        if (!isPaused) {
          currentTime--;
          updateTimerDisplay();
          if (currentTime <= 0) {
            clearInterval(timer);
            alert("Time's up!");
            resetTimer();
          }
        }
      }, 1000);
    }

    function pauseTimer() {
      isPaused = true;
      startButton.textContent = "Resume";
      startButton.classList.remove("hidden");
      pauseButton.classList.add("hidden");
    }

    function resetTimer() {
      clearInterval(timer);
      isPaused = false;
      if (pomodoroButton.classList.contains("active"))
        currentTime = WORK_DURATION;
      else if (shortBreakButton.classList.contains("active"))
        currentTime = SHORT_BREAK_DURATION;
      else currentTime = LONG_BREAK_DURATION;

      startButton.textContent = "Start";
      startButton.classList.remove("hidden");
      pauseButton.classList.add("hidden");
      updateTimerDisplay();
    }

    // Attach Events
    startButton.addEventListener("click", () => {
      isPaused = false;
      startTimer();
    });
    pauseButton.addEventListener("click", pauseTimer);
    resetButton.addEventListener("click", resetTimer);

    [pomodoroButton, shortBreakButton, longBreakButton].forEach((button) => {
      button.addEventListener("click", () => {
        [pomodoroButton, shortBreakButton, longBreakButton].forEach((btn) =>
          btn.classList.remove("active")
        );
        button.classList.add("active");
        resetTimer();
      });
    });

    updateTimerDisplay();

    // ================= Music Player =================
    const audioPlayer = document.getElementById("audio-player");
    const lofiBtn = document.getElementById("lofi-mode");
    const chillBtn = document.getElementById("chill-mode");
    const rainyBtn = document.getElementById("rainy-mode");

    // One track per mode (replace these with your real URLs)
    const tracks = {
      lofi: "music/lofi.mp3",
      chill: "music/cozy.mp3",
      rainy: "music/rain.mp3",
    };

    let currentMode = "lofi";

    function switchMode(mode) {
      currentMode = mode;

      // Remove all active + theme classes
      [lofiBtn, chillBtn, rainyBtn].forEach((btn) =>
        btn.classList.remove(
          "active",
          "lofi-active",
          "chill-active",
          "rainy-active"
        )
      );

      // Add active + theme class to selected mode
      if (mode === "lofi") lofiBtn.classList.add("active", "lofi-active");
      if (mode === "chill") chillBtn.classList.add("active", "chill-active");
      if (mode === "rainy") rainyBtn.classList.add("active", "rainy-active");

      // Load track
      audioPlayer.src = tracks[mode];

      // --- FIX STARTS HERE ---
      // Force play immediately when user clicks a mode
      audioPlayer.play();

      // Force button text to say "Pause" so it stays in sync
      const btn = document.getElementById("play-pause-btn");
      if (btn) btn.textContent = "Pause";
      // --- FIX ENDS HERE ---
    }

    const playPauseBtn = document.getElementById("play-pause-btn");

    playPauseBtn.addEventListener("click", () => {
      if (audioPlayer.paused) {
        audioPlayer.play();
        playPauseBtn.textContent = "Pause";
      } else {
        audioPlayer.pause();
        playPauseBtn.textContent = "Play";
      }
    });

    lofiBtn.addEventListener("click", () => switchMode("lofi"));
    chillBtn.addEventListener("click", () => switchMode("chill"));
    rainyBtn.addEventListener("click", () => switchMode("rainy"));

    // Load default (Lofi)
    //switchMode("lofi");
  };

  document.getElementById("pomodoro-link").addEventListener("click", (e) => {
    e.preventDefault();
    renderPomodoro();
  });

  // Chatbot functionality
  // --- Chatbot Elements ---
  const chatbotToggle = document.getElementById("chatbot-toggle");
  const chatbotBox = document.getElementById("chatbot-box");
  const chatbotClose = document.getElementById("chatbot-close");
  const chatbotMessages = document.getElementById("chatbot-messages");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotSend = document.getElementById("chatbot-send");

  const botIntents = {
    greetings: [
      "Hello! How can I help you with GD Goenka Hub?",
      "Hi there! What would you like to know?",
      "Need help navigating GD Goenka Hub?",
    ],
    roadmaps: [
      {
        text: "Taking you to the Career Roadmaps section.",
        action: () => {
          renderHome();

          setTimeout(() => {
            const section = document.getElementById("roadmaps-section");
            if (section) {
              section.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, 300);
        },
      },
    ],

    societies: [
      {
        text: "Opening the communities page for you.",
        action: () => {
          renderSocieties();
        },
      },
    ],
    okay: [
      "Glad to help!",
      "Awesome!",
      "Great! Let me know if you need anything else.",
    ],
    thanks: ["You're welcome!", "Happy to help!", "No problem!"],
    bye: ["Goodbye!", "See you later!", "Have a great day!"],
    games: [
      {
        text: "Opening the games section for you.",
        action: () => renderGames(),
      },
    ],
    resources: [
      {
        text: "Loading resources.",
        action: () => renderResources(),
      },
    ],
    cgpa: [
      {
        text: "Opening the CGPA calculator.",
        action: () => loadSection("notes-link"),
      },
    ],
    about: [
      {
        text: "Let me show you the About section.",
        action: () => loadSection("about-us-link"),
      },
    ],
    events: [
      {
        text: "Loading the events section now.",
        action: () => loadSection("events-link"),
      },
    ],
    pomodoro: [
      {
        text: "Taking you to the Pomodoro timer.",
        action: () => loadSection("pomodoro-link"),
      },
    ],
    fallback: [
      "Sorry, I didn't get that. Try asking about resources, games, the CGPA calculator, or events.",
    ],
  };
  // --- Utility: Pick a random response from an intent ---
  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // --- Message UI ---
  const addMessage = (sender, text) => {
    const messageEl = document.createElement("div");
    messageEl.style.marginBottom = "10px";
    messageEl.style.padding = "8px";
    messageEl.style.borderRadius = "10px";
    messageEl.style.maxWidth = "80%";

    if (sender === "user") {
      messageEl.style.backgroundColor = "#7a1f38";
      messageEl.style.color = "white";
      messageEl.style.marginLeft = "auto";
    } else {
      messageEl.style.backgroundColor = "#2a2a2a";
      messageEl.style.color = "white";
    }

    // FIX: support both string and object
    messageEl.textContent = typeof text === "string" ? text : text.text;

    chatbotMessages.appendChild(messageEl);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  };

  // --- Bot NLP Logic ---
  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();

    if (msg.match(/\b(hi|hello|hey)\b/)) return getRandom(botIntents.greetings);
    if (msg.match(/\b(okay|ok|fine)\b/)) return getRandom(botIntents.okay);
    if (msg.match(/\b(thank|thanks)\b/)) return getRandom(botIntents.thanks);
    if (msg.match(/\b(bye|goodbye|see ya)\b/)) return getRandom(botIntents.bye);
    if (msg.includes("resource")) return getRandom(botIntents.resources);
    if (msg.includes("cgpa") || msg.includes("gpa"))
      return getRandom(botIntents.cgpa);
    if (
      msg.includes("career") ||
      msg.includes("roadmap") ||
      msg.includes("path")
    )
      return getRandom(botIntents.roadmaps);
    if (msg.includes("game")) return getRandom(botIntents.games); // Keep this
    // Checks for "society", "societies", or "club"
    if (
      msg.includes("society") ||
      msg.includes("societies") ||
      msg.includes("club")
    )
      return getRandom(botIntents.societies);
    if (msg.includes("about")) return getRandom(botIntents.about);
    if (msg.includes("event") || msg.includes("calendar"))
      return getRandom(botIntents.events);

    // fallback
    return getRandom(botIntents.fallback);
  };

  // --- Send Message ---
  const sendMessage = () => {
    const userMessage = chatbotInput.value;
    if (userMessage.trim() === "") return;
    addMessage("user", userMessage);
    chatbotInput.value = "";

    setTimeout(() => {
      const botResponse = getBotResponse(userMessage);

      if (typeof botResponse === "string") {
        // Normal text response
        addMessage("bot", botResponse);
      } else if (botResponse && typeof botResponse === "object") {
        // Advanced response with action
        addMessage("bot", botResponse.text);
        if (botResponse.action) botResponse.action();
      }
    }, 500);
  };
  const handleRouting = () => {
    const hash = window.location.hash;

    // 1. If no hash, go Home
    if (!hash || hash === "#home") {
      renderHome(false);
      return;
    }

    const cleanHash = decodeURIComponent(hash.substring(1));
    const parts = cleanHash.split("/");
    const mainPage = parts[0];

    // ROUTING LOGIC
    if (mainPage === "resources") renderResources(false);
    else if (mainPage === "societies") renderSocieties(false);
    else if (mainPage === "games") renderGames(false);
    else if (mainPage === "cgpa") renderPerformance(false);
    else if (mainPage === "events") renderEventCalendar(false);
    else if (mainPage === "pomodoro") renderPomodoro(false);
    else if (mainPage === "about") renderAboutUs(false);
    // Specific fix for Roadmaps: if hash is #roadmaps, go home and scroll
    else if (mainPage === "roadmaps") {
      renderHome(false);
      setTimeout(() => {
        const section = document.getElementById("roadmaps-section");
        if (section) section.scrollIntoView();
      }, 100);
    } else if (mainPage === "game" && parts[1]) {
      // ... (keep your existing game routing)
      if (parts[1] === "tictactoe") renderTicTacToe(false);
      else if (parts[1] === "memory") renderMemoryGame(false);
      else if (parts[1] === "puzzle") renderPuzzleGame(false);
      else if (parts[1] === "pong") renderPongGame(false);
      else if (parts[1] === "coding") {
        if (parts[2]) renderCodingQuestions(parts[2], false);
        else renderCodingGame(null, false);
      }
    } else if (branches[mainPage]) {
      if (parts.length === 1) renderBranchYears(mainPage, false);
      else if (parts.length === 2)
        renderYearSemesters(mainPage, parts[1], false);
      else if (parts.length === 3)
        renderSemesterSubjects(
          mainPage,
          parts[1],
          parts[2].replace(/-/g, " "),
          false
        );
    } else if (
      subjectLinks[mainPage.replace(/-/g, " ")] ||
      pyqLinks[mainPage.replace(/-/g, " ")]
    ) {
      renderSubjectOptions(mainPage.replace(/-/g, " "), "", "", "", false);
    } else {
      renderHome(false);
    }
  };
  // --- Browser Back/Forward Buttons ---
  window.addEventListener("popstate", (event) => {
    if (event.state) {
      const s = event.state;
      if (s.page === "home") renderHome(false);
      else if (s.page === "resources") renderResources(false);
      else if (s.page === "societies") renderSocieties(false);
      else if (s.page === "games") renderGames(false);
      else if (s.page === "cgpa") renderPerformance(false);
      else if (s.page === "about") renderAboutUs(false);
      else if (s.page === "events") renderEventCalendar(false);
      else if (s.page === "pomodoro") renderPomodoro(false);
      else if (s.page === "roadmap-detail") renderRoadmapDetails(s.key);
      else if (s.page === "years") renderBranchYears(s.branchId, false);
      else if (s.page === "semesters")
        renderYearSemesters(s.branchId, s.year, false);
      else if (s.page === "subjects")
        renderSemesterSubjects(s.branchId, s.year, s.semester, false);
      else if (s.page === "options")
        renderSubjectOptions(s.subject, s.branch, s.year, s.semester, false);
      else if (s.page === "tictactoe") renderTicTacToe(false);
      else if (s.page === "memory") renderMemoryGame(false);
      else if (s.page === "puzzle") renderPuzzleGame(false);
      else if (s.page === "pong") renderPongGame(false);
      else if (s.page === "coding") renderCodingGame(null, false);
      else if (s.page === "coding-questions")
        renderCodingQuestions(s.level, false);
    } else {
      handleRouting();
    }
  });

  // --- Initial Page Load ---
  handleRouting();
  // --- Event Listeners ---
  chatbotToggle.addEventListener("click", () => {
    const isVisible = chatbotBox.style.display === "flex";
    chatbotBox.style.display = isVisible ? "none" : "flex";
    if (!isVisible) {
      addMessage("bot", "Hi! I'm your assistant. How can I help you today?");
    }
  });
  chatbotClose.addEventListener("click", () => {
    chatbotBox.style.display = "none";
  });
  chatbotSend.addEventListener("click", sendMessage);
  chatbotInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
}); // End of DOMContentLoaded


