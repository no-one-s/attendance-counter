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
        periods: [{ start: 14, end: 15 }]
      },
      {
        lecture: "EE-101",
        periods: [{ start: 15, end:23 }] //extended for project work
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

//local storage
let attendanceData = {
  EC101: { present: 0, absent: 0 },
  EN101: { present: 0, absent: 0 },
  MA121: { present: 0, absent: 0 },
  CY101: { present: 0, absent: 0 },
  MB101: { present: 0, absent: 0 },
  CE101: { present: 0, absent: 0 },
  CS121: { present: 0, absent: 0 },
  EE101: { present: 0, absent: 0 },

  // labs (Group 3)
  CS121LAB: { present: 0, absent: 0 },
  CY102LAB: { present: 0, absent: 0 },
  EE102LAB: { present: 0, absent: 0 }
};

lastmarkedLecture = {
    lecture: null,
    time: null,
    status: null
};

//load attendance data from local storage
loadAttendanceData();
loadlastMarkedInfo();
showattendance();

//logics
let currentLecture = getCurrentLecture();

if (currentLecture) {
    currentLectureListEL.innerHTML = `
    <li>${currentLecture}</li>
    <li>Day: ${getdayOfWeek(day)}</li>
    <li>Hour: ${hour}:00 - ${hour + 1}:00</li>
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

function markAttendance(lectureCode, status) {
    if (attendanceData[lectureCode]) {
        if (status === "present") {
            attendanceData[lectureCode].present += 1;
        } 
        else if (status === "absent") {
            attendanceData[lectureCode].absent += 1;
        }
        saveAttendanceData();
    }
}

function getdayOfWeek(){
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[day];
}

function saveAttendanceData() {
    localStorage.setItem("attendanceData", JSON.stringify(attendanceData));
}

function loadAttendanceData() {
    const data = localStorage.getItem("attendanceData");
    if (data) {
        attendanceData = JSON.parse(data);
    }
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
        li.innerHTML = `${lecture}:\n
        Present: ${attendanceData[lecture].present}
        Absent: ${attendanceData[lecture].absent}`;
        attendancelistEL.appendChild(li);
    }
}
