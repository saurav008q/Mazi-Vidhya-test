function toggleMenu() {
    var menu = document.getElementById("navMenu");
    menu.classList.toggle("active");
}

/* Modal Functions */
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}

/* CGPA Calculator */
function calcCGPA() {
    const input = document.getElementById('sgpaList').value;
    const resultDiv = document.getElementById('cgpaResult');
    
    if(!input.trim()) {
        showResult(resultDiv, "Please enter your SGPAs.", "error");
        return;
    }
    
    const sgpas = input.split(',').map(v => parseFloat(v.trim())).filter(v => !isNaN(v));
    if(sgpas.length === 0) {
        showResult(resultDiv, "Invalid input. Please enter numbers separated by commas.", "error");
        return;
    }
    
    const sum = sgpas.reduce((a, b) => a + b, 0);
    const cgpa = (sum / sgpas.length).toFixed(2);
    showResult(resultDiv, `Your Estimated CGPA is: ${cgpa}`, "success");
}

/* Percentage Calculator */
function calcPercentage() {
    const cgpa = parseFloat(document.getElementById('cgpaVal').value);
    const multiplier = document.getElementById('cgpaMultiplier').value;
    const resultDiv = document.getElementById('percResult');
    
    if(isNaN(cgpa)) {
        showResult(resultDiv, "Please enter a valid CGPA.", "error");
        return;
    }
    
    let percentage = 0;
    if(multiplier === "9.5") {
        percentage = cgpa * 9.5;
    } else if(multiplier === "10") {
        percentage = cgpa * 10;
    } else if(multiplier === "minus7.5") {
        percentage = (cgpa * 10) - 7.5;
    }
    
    if(percentage > 100) percentage = 100;
    if(percentage < 0) percentage = 0;
    
    showResult(resultDiv, `Your Percentage is: ${percentage.toFixed(2)}%`, "success");
}

/* Attendance Calculator */
function calcAttendance() {
    const total = parseFloat(document.getElementById('totalClasses').value);
    const attended = parseFloat(document.getElementById('attendedClasses').value);
    const target = parseFloat(document.getElementById('targetAtt').value);
    const resultDiv = document.getElementById('attResult');
    
    if(isNaN(total) || isNaN(attended) || isNaN(target)) {
        showResult(resultDiv, "Please fill all the fields.", "error");
        return;
    }
    if(attended > total) {
        showResult(resultDiv, "Attended classes cannot be more than total classes.", "error");
        return;
    }
    
    const currentAtt = (attended / total) * 100;
    
    if (currentAtt < target) {
        let required = Math.ceil(((target/100) * total - attended) / (1 - (target/100)));
        if(required === Infinity || required < 0) required = 0; // Edge cases like target 100%
        showResult(resultDiv, `Current: ${currentAtt.toFixed(2)}%. You need to attend ${required} more consecutive classes to reach ${target}%.`, "error");
    } else {
        const canMiss = Math.floor((attended * 100 - target * total) / target);
        showResult(resultDiv, `Current: ${currentAtt.toFixed(2)}%. You can safely miss ${canMiss} classes and keep ${target}%.`, "success");
    }
}

function showResult(element, text, type) {
    element.style.display = "block";
    element.className = `calc-result ${type}`;
    element.innerText = text;
}

/* Simulate Redirect for placeholders */
function simulateRedirect(portalName) {
    let toast = document.getElementById("redirectToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "redirectToast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-spinner fa-spin" style="margin-right: 8px;"></i> Redirecting to ${portalName}...`;
    toast.classList.add("show");
    
    setTimeout(function(){ 
        toast.classList.remove("show"); 
    }, 2500);
}

/* Prevent default for empty links to show feedback */
document.querySelectorAll('a[href="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        simulateRedirect("Internal Component");
    });
});

/* Theme Toggle Logic */
const currentTheme = localStorage.getItem('theme') || null;

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
}

window.addEventListener('DOMContentLoaded', () => {
    const icon = document.getElementById('theme-icon');
    if (currentTheme === 'dark' && icon) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
});

function toggleTheme() {
    let theme = document.documentElement.getAttribute('data-theme');
    const icon = document.getElementById('theme-icon');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        if(icon) {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        if(icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
}
