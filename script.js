const classNumInput = document.getElementById("classNum");
const studentName = document.getElementById("studentName");
const generateBtn = document.getElementById("generateBtn");
const assignedList = document.getElementById("assignedList");
const message = document.getElementById("message");

let targetSize = 0; 
let assignedCount = 0;

let classCounts = {
    4: 0,
    5: 0,
    6: 0
};

// Helper: shuffle an array
const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

// Calculate ideal distribution
const getIdealDistribution = (total) => {
    const base = Math.floor(total / 3);
    const remainder = total % 3;

    return {
        4: base + (remainder > 0 ? 1 : 0),
        5: base + (remainder > 1 ? 1 : 0),
        6: base
    };
};

let ideal = { 4: 0, 5: 0, 6: 0 };

const getRandomBalancedClass = () => {
    const classes = shuffle([4, 5, 6]);

    for (let c of classes) {
        if (classCounts[c] < ideal[c]) {
            classCounts[c]++;
            return c;
        }
    }

    return classes[0];
};

const getClass = () => {
    if (assignedCount === 0) {
        targetSize = parseInt(classNumInput.value);

        if (isNaN(targetSize) || targetSize <= 0) {
            alert("Enter class size first");
            return;
        }

        ideal = getIdealDistribution(targetSize);
    }

    if (assignedCount >= targetSize) {
        message.textContent = "All students have been assigned.";
        return;
    }

    const student = studentName.value.trim();

    if (!student) {
        alert("Enter student name");
        return;
    }

    const assignedClass = getRandomBalancedClass();
    assignedCount++;

    const text = `Hello ${student.toUpperCase()}, please head to Grade ${assignedClass}`;
    const listText = `${student.toUpperCase()} ➞ `
    const styledClass = `Grade ${assignedClass}`


    message.textContent = text;

    const li = document.createElement("li");
    li.textContent = listText;
    // li.classList.add(`grade${assignedClass}`);

    const span = document.createElement("span");
    span.textContent = styledClass;
    span.classList.add(`grade${assignedClass}`);
    li.appendChild(span);
    
    assignedList.appendChild(li);
    assignedList.scrollTop = assignedList.scrollHeight;

    studentName.value = "";
};

generateBtn.addEventListener("click", getClass);
