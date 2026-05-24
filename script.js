//time and day
let now = new Date();
let day = now.getDay();//0-6, 0 is Sunday
let hour = now.getHours();//0-23, 0 is midnight

// class schedule (Group 3)
const schedule = {
  monday: {
    day: 1,
    subjects: [
      {
        lecture: "EC-101",
        periods: [{ start: 9, end: 10 }]
      },
      {
        lecture: "EN-101",
        periods: [{ start: 10, end: 11 }]
      },
      {
        lecture: "MA-121",
        periods: [{ start: 11, end: 12 }]
      },
      {
        lecture: "CY-101",
        periods: [{ start: 12, end: 13 }]
      },
      {
        lecture: "EE-102 (Lab - Gr 3)",
        periods: [{ start: 14, end: 16 }]
      }
    ]
  },

  tuesday: {
    day: 2,
    subjects: [
      {
        lecture: "EC-101",
        periods: [{ start: 8, end: 10 }]
      },
      {
        lecture: "EN-101",
        periods: [{ start: 10, end: 11 }]
      },
      {
        lecture: "MA-121",
        periods: [{ start: 11, end: 12 }]
      },
      {
        lecture: "CY-101",
        periods: [{ start: 12, end: 13 }]
      },
      {
        lecture: "CS-121LAB",
        periods: [{ start: 14, end: 16 }]
      }
    ]
  },

  wednesday: {
    day: 3,
    subjects: [
      {
        lecture: "MA-121",
        periods: [{ start: 11, end: 12 }]
      },
      {
        lecture: "CY-101",
        periods: [{ start: 12, end: 13 }]
      }
    ]
  },

  thursday: {
    day: 4,
    subjects: [
      {
        lecture: "CE-101",
        periods: [{ start: 9, end: 10 }]
      },
      {
        lecture: "CE-101LAB",
        periods: [{ start: 10, end: 12 }]
      },
      {
        lecture: "MB-101",
        periods: [{ start: 12, end: 13 }]
      },
      {
        lecture: "CS-121",
        periods: [{ start: 14, end: 15 }]
      },
      {
        lecture: "EE-101",
        periods: [{ start: 15, end: 16 }]
      }
    ]
  },

  friday: {
    day: 5,
    subjects: [
      {
        lecture: "CY-102LAB",
        periods: [{ start: 11, end: 13 }]
      },
      {
        lecture: "CS-121",
        periods: [{ start: 10, end: 11 }]
      },
      {
        lecture: "EE-101",
        periods: [{ start: 14, end:15 }]
      }
    ]
  }
};

//getting html elements
const lectureEL = document.getElementById("current-lecture");
const currentLectureListEL = document.getElementById("current-lecture-list");
const presentBtn = document.getElementById("present-btn");
const absentBtn = document.getElementById("absent-btn");
const attendancelistEL = document.getElementById("attendance-list");
const lastAttendanceUpdateEL = document.getElementById("last-attendance-update");
const courseCodeInput = document.getElementById("course-code");
const extraPresentBtn = document.getElementById("extra-present-btn");
const extraAbsentBtn = document.getElementById("extra-absent-btn");
const extraClassStatus = document.getElementById("extra-class-status");

//local storage
let attendanceData = {
  // EC101: { present: 3, absent: 0 },
  // EN101: { present: 3, absent: 0 },
  // MA121: { present: 6, absent: 0 },
  // CY101: { present: 6, absent: 0 },
  // MB101: { present: 3, absent: 0 },
  // CE101: { present: 3, absent: 0 },
  // CS121: { present: 4, absent: 0 },
  // EE101: { present: 5, absent: 0 },

  // // labs (Group 3)
  // CS121LAB: { present: 1, absent: 0 },
  // CY102LAB: { present: 2, absent: 0 },
  // EE102LAB: { present: 2, absent: 0 }
};

lastmarkedLecture = {
    lecture: null,
    time: null,
    status: null
};

//load attendance data from local storage
loadAttendanceData();
loadlastMarkedInfo();

//initial display
showattendance();
showlastMarkedInfo();

//logics
let currentLecture = getCurrentLecture();

if (currentLecture) {
    currentLectureListEL.innerHTML = `
    <li>${currentLecture}</li>
    <li>Day: ${getdayOfWeek(day)}</li>
    <li>Time: ${getCurrentLecturetime()}</li>
    `;

} else {
    lectureEL.innerHTML = "No lecture is currently scheduled.";
}

if (currentLecture && lastmarkedLecture.lecture === currentLecture && lastmarkedLecture.time === hour) {
    if (lastmarkedLecture.status === "present") {
        presentBtn.disabled = true;
        absentBtn.addEventListener("click", function() {
            attendanceData[currentLecture.split(" ")[0].replace("-", "")].present -= 1;  
        });
    }
    else if (lastmarkedLecture.status === "absent") {
        absentBtn.disabled = true;
        presentBtn.addEventListener("click", function() {
            attendanceData[currentLecture.split(" ")[0].replace("-", "")].absent -= 1;  
        });
    }
}


presentBtn.addEventListener("click", function() {
    if (currentLecture) {
        let lectureCode = currentLecture.split(" ")[0].replace("-", "");
        markAttendance(lectureCode, "present");
        alert(`Marked present for ${currentLecture}`);
        status = "present";
        lastMarkedInfoUpdate();
        reload();
    } else {
        alert("No lecture is currently scheduled.");
    }
});

absentBtn.addEventListener("click", function() {
    if (currentLecture) {
        let lectureCode = currentLecture.split(" ")[0].replace("-", "");
        markAttendance(lectureCode, "absent");
        alert(`Marked absent for ${currentLecture}`);
        status = "absent";
        lastMarkedInfoUpdate();
        reload();
    } else {
        alert("No lecture is currently scheduled.");
    }
});

//extra class attendance handling
extraPresentBtn.addEventListener("click", function() {
    markExtraClassAttendance("present");
});

extraAbsentBtn.addEventListener("click", function() {
    markExtraClassAttendance("absent");
});

courseCodeInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        markExtraClassAttendance("present");
    }
});

//fuctions
function getTodaySchedule() {
    for (let key in schedule) {
        if (schedule[key].day === day) {
            return schedule[key];
        }
    }
    return null;
}

function getCurrentLecture() {
    let todaySchedule = getTodaySchedule();
    if (todaySchedule) {
        for (let subject of todaySchedule.subjects) {
            for (let period of subject.periods) {
                if (hour >= period.start && hour < period.end) {
                    return subject.lecture;
                }
            }
        }
    }
    return null;
}

function getCurrentLecturetime() {
    let todaySchedule = getTodaySchedule();
    if (todaySchedule) {
        for (let subject of todaySchedule.subjects) {
            for (let period of subject.periods) {
                if (hour >= period.start && hour < period.end) {
                    return `${period.start}:00 - ${period.end}:00`;
                }
            }
        }
    }
    return null;
}

function markAttendance(lectureCode, status) {
    if (attendanceData[lectureCode]) {
        if (status === "present") {
            attendanceData[lectureCode].present += 1;
            updateServerAttendance(lectureCode, 1, 0);
        } 
        else if (status === "absent") {
            attendanceData[lectureCode].absent += 1;
            updateServerAttendance(lectureCode, 0, 1);
        }
        // localStorage only used for last marked lecture now
        showattendance();
    }
}

function getdayOfWeek(){
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[day];
}

// remove saveAttendanceData - server updates now happen per course

function updateServerAttendance(courseCode, present, absent) {
    async function postData() {
        try {
            const response = await fetch(`https://attendance-counter-z8jj.onrender.com/attendance/${courseCode}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ present, absent })
            });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }   
        } catch (error) {
            console.error('There was a problem with the fetch operation:', error);
        }
    }
    postData();
}

function loadAttendanceData() {
    async function fetchData() {
        try {
            const response = await fetch('https://attendance-counter-z8jj.onrender.com/attendance');
            if (!response.ok) {                
              throw new Error('Network response was not ok');
            }
            const data = await response.json();
            attendanceData = data;
            showattendance();
        } catch (error) {
            console.error('There was a problem with the fetch operation:', error);
        }
    }
    fetchData();

//    const data = localStorage.getItem("attendanceData");
}


function lastMarkedInfoUpdate() {
    lastmarkedLecture.lecture = currentLecture;
    lastmarkedLecture.time = hour;
    lastmarkedLecture.status = status;
    localStorage.setItem("lastmarkedLecture", JSON.stringify(lastmarkedLecture));
}

function loadlastMarkedInfo() {
    const data = localStorage.getItem("lastmarkedLecture");
    if (data) {
        lastmarkedLecture = JSON.parse(data);
    }
}

function reload() {
    location.reload();
}

function showattendance() {
    attendancelistEL.innerHTML = "";
    for (let lecture in attendanceData) {
        let li = document.createElement("li");
        li.innerHTML = `<ul>${lecture}: <br>
        <Li>Presents: ${attendanceData[lecture].present}</li>
        <Li>Absents: ${attendanceData[lecture].absent}</li>
        <Li>total classes: ${attendanceData[lecture].present + attendanceData[lecture].absent}</li>
        <Li>presence percentage: ${attendanceData[lecture].present + attendanceData[lecture].absent === 0 ? 0 : ((attendanceData[lecture].present / (attendanceData[lecture].present + attendanceData[lecture].absent)) * 100).toFixed(2)}%</li>
        </ul>`;
        attendancelistEL.appendChild(li);
    }
}

function showlastMarkedInfo() {
    if (lastmarkedLecture.lecture) {
        lastAttendanceUpdateEL.innerHTML = `Last marked lecture: ${lastmarkedLecture.lecture} at ${lastmarkedLecture.time}:00 as ${lastmarkedLecture.status}`;
    } else {
        lastAttendanceUpdateEL.innerHTML = "No attendance marked yet.";
    }
}

function markExtraClassAttendance(attendanceStatus) {
    const courseCode = courseCodeInput.value.trim().toUpperCase();
    
    if (!courseCode) {
        extraClassStatus.innerHTML = "<strong>Error:</strong> Please enter a course code.";
        extraClassStatus.classList.add("show");
        return;
    }
    
    // Normalize course code (remove hyphens for storage)
    const normalizedCode = courseCode.replace("-", "");
    
    // Initialize course if it doesn't exist
    if (!attendanceData[normalizedCode]) {
        attendanceData[normalizedCode] = { present: 0, absent: 0 };
    }
    
    // Mark attendance
    if (attendanceStatus === "present") {
        attendanceData[normalizedCode].present += 1;
        updateServerAttendance(normalizedCode, 1, 0);
        extraClassStatus.innerHTML = `<strong>✓ Marked Present:</strong> ${courseCode}`;
    } else if (attendanceStatus === "absent") {
        attendanceData[normalizedCode].absent += 1;
        updateServerAttendance(normalizedCode, 0, 1);
        extraClassStatus.innerHTML = `<strong>✓ Marked Absent:</strong> ${courseCode}`;
    }
    
    extraClassStatus.classList.add("show");
    courseCodeInput.value = "";
    courseCodeInput.focus();
    showattendance();
    
    // Hide status message after 3 seconds
    setTimeout(function() {
        extraClassStatus.classList.remove("show");
    }, 3000);
}


//timetable generation

const timeSlots = [9,10,11,12,13,14,15,16,17];

const scheduleT = {
  Monday: [
    { name: "EC-101", start: 9, end: 10 },
    { name: "EN-101", start: 10, end: 11 },
    { name: "MA-121", start: 11, end: 12 },
    { name: "CY-101", start: 12, end: 13 },
    { name: "CS-121 L-3 Gr-1", start: 14, end: 16, lab: true }
  ],
  Tuesday: [
    { name: "EC-101", start: 9, end: 10 },
    { name: "EN-101", start: 10, end: 11 },
    { name: "MA-121", start: 11, end: 12 },
    { name: "CY-101", start: 12, end: 13 },
    { name: "CS-121 LAB", start: 14, end: 16, lab: true }
  ],
  Wednesday: [
    { name: "MA-121", start: 11, end: 12 },
    { name: "CY-101", start: 12, end: 13 }
  ],
  Thursday: [
    { name: "CE-101", start: 9, end: 10 },
    { name: "CE-101 LAB", start: 10, end: 12, lab: true },
    { name: "MB-101", start: 12, end: 13 },
    { name: "CS-121", start: 14, end: 15 },
    { name: "EE-101", start: 15, end: 16 }
  ],
  Friday: [
     { name: "CS-121", start: 10, end: 11 },
    { name: "CY-102 LAB", start: 11, end: 13, lab: true },
    { name: "EE-101", start: 14, end: 15 }
  ]
};

 const tbody = document.querySelector("#timetable tbody");

for (const day in scheduleT) {
  const row = document.createElement("tr");
  const dayCell = document.createElement("td");
  dayCell.textContent = day;
  dayCell.className = "day";
  row.appendChild(dayCell);

  let currentTime = 9;

  scheduleT[day].forEach(item => {
    while (currentTime < item.start) {
      row.appendChild(document.createElement("td"));
      currentTime++;
    }

    const cell = document.createElement("td");
    cell.colSpan = item.end - item.start;
    cell.textContent = item.name;
    cell.className = item.lab ? "lab" : "lecture";
    row.appendChild(cell);

    currentTime = item.end;
  });

  while (currentTime < 18) {
    row.appendChild(document.createElement("td"));
    currentTime++;
  }

  tbody.appendChild(row);
}
