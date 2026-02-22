if (!localStorage.getItem("token")) {
  window.location.href = "login.html";
}
const API = "http://localhost:5000";
// Pre-request location permission once
window.addEventListener("load", () => {

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            console.log("Location permission granted");
        },
        (err) => {
            console.log("Location permission denied");
        }
    );

});

const content = document.getElementById("content");
const modal = document.getElementById("featureModal");
const modalContent = document.getElementById("modalContent");

// =======================
// SWITCH TAB
// =======================
async function switchTab(module) {

    try {
        const res = await fetch(`${API}/api/${module}/dashboard`);
        const data = await res.json();
        renderModule(data, module);
    } catch (err) {
        content.innerHTML = "<p class='text-red-500'>Server not reachable</p>";
    }
}

// =======================
// RENDER MODULE
// =======================
function renderModule(data, module) {

    content.innerHTML = `
        <h2 class="text-3xl font-bold mb-6">${data.module}</h2>

        <div class="grid md:grid-cols-2 gap-6">
            ${data.features.map(f => `
                <div onclick="handleFeature('${module}', '${f}')"
                    class="cursor-pointer bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
                    <h3 class="text-lg font-semibold">${f}</h3>
                </div>
            `).join("")}
        </div>
    `;
}

// =======================
// HANDLE FEATURE
// =======================
function handleFeature(module, feature) {

    if (module === "girl") {

        if (feature.includes("Growth")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Growth Monitoring</h2>
                <input id="height" placeholder="Height (cm)" class="border p-2 w-full mb-2 rounded">
                <input id="weight" placeholder="Weight (kg)" class="border p-2 w-full mb-2 rounded">
                <input id="age" placeholder="Age" class="border p-2 w-full mb-2 rounded">
                <button onclick="analyzeGrowth()" class="bg-purple-600 text-white px-4 py-2 rounded">Analyze</button>
                <div id="growthResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Vaccination")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Vaccination Tracking</h2>
                <input id="childName" placeholder="Child Name" class="border p-2 w-full mb-2 rounded">
                <input id="parentPhone" placeholder="Parent Phone" class="border p-2 w-full mb-2 rounded">
                <input id="vaccineName" placeholder="Vaccine Name" class="border p-2 w-full mb-2 rounded">
                <input id="dueDate" type="date" class="border p-2 w-full mb-2 rounded">
                <button onclick="saveVaccination()" class="bg-purple-600 text-white px-4 py-2 rounded">Save</button>
            `);
        }

        if (feature.includes("School")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Nearest School</h2>
                <input id="location" placeholder="City" class="border p-2 w-full mb-2 rounded">
                <button onclick="recommendSchool()" class="bg-purple-600 text-white px-4 py-2 rounded">Find School</button>
                <div id="schoolResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Scheme")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Scheme Eligibility</h2>
                <input id="income" placeholder="Family Income" class="border p-2 w-full mb-2 rounded">
                <button onclick="checkScheme()" class="bg-purple-600 text-white px-4 py-2 rounded">Check</button>
                <div id="schemeResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Emergency")) {
            triggerEmergency();
        }
    }

    if (module === "student") {

        if (feature.includes("Period")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Period Tracker</h2>
                <input id="lastPeriod" type="date" class="border p-2 w-full mb-2 rounded">
                <input id="cycleLength" placeholder="Cycle Length" class="border p-2 w-full mb-2 rounded">
                <button onclick="savePeriod()" class="bg-pink-500 text-white px-4 py-2 rounded">Save</button>
                <button onclick="predictPeriod()" class="bg-purple-600 text-white px-4 py-2 rounded ml-2">Predict</button>
                <div id="periodResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Scholarship")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Scholarship Finder</h2>
                <input id="field" placeholder="Field" class="border p-2 w-full mb-2 rounded">
                <input id="marks" placeholder="Marks" class="border p-2 w-full mb-2 rounded">
                <input id="income" placeholder="Income" class="border p-2 w-full mb-2 rounded">
                <input id="state" placeholder="State" class="border p-2 w-full mb-2 rounded">
                <button onclick="findScholarship()" class="bg-green-600 text-white px-4 py-2 rounded">Find</button>
                <div id="scholarshipResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("AI")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">AI Career Guidance</h2>
                <textarea id="aiInput" class="border p-2 w-full mb-2 rounded"></textarea>
                <button onclick="askAI()" class="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
                <div id="aiResult" class="mt-3"></div>
            `);
        }
    }
    // ================= MOTHERHOOD =================
    if (module === "motherhood") {

        if (feature.includes("Pregnancy")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Pregnancy Week Tracker</h2>
                <input id="lmpDate" type="date" class="border p-2 w-full mb-2 rounded">
                <button onclick="calculateWeek()" 
                    class="bg-purple-600 text-white px-4 py-2 rounded">
                    Calculate
                </button>
                <div id="weekResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Nutrition")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Nutrition Guide</h2>
                <input id="pregWeek" placeholder="Enter Pregnancy Week"
                    class="border p-2 w-full mb-2 rounded">
                <button onclick="getNutrition()" 
                    class="bg-green-600 text-white px-4 py-2 rounded">
                    Get Advice
                </button>
                <div id="nutritionResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Hospital")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Hospital Finder</h2>
                <input id="motherCity" placeholder="Enter City"
                    class="border p-2 w-full mb-2 rounded">
                <button onclick="findHospital()" 
                    class="bg-blue-600 text-white px-4 py-2 rounded">
                    Find Hospital
                </button>
                <div id="hospitalResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Emergency")) {
            alert("Emergency Alert Sent to Guardian 🚨");
        }
    }
    if (module === "safety") 
    {

        // ✅ FIX: SOS EMERGENCY ALERT
        if (feature.includes("SOS")) {
            sendSOS();
        }

        if (feature.includes("Add Emergency Contact"))
        {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Add Emergency Contact</h2>
                <input id="contactName" placeholder="Contact Name"
                    class="border p-2 w-full mb-2 rounded">
                <input id="contactPhone" placeholder="Contact Phone (+91...)"
                    class="border p-2 w-full mb-2 rounded">
                <button onclick="saveEmergencyContact()"
                    class="bg-purple-600 text-white px-4 py-2 rounded">
                    Save Contact
                </button>
                <div id="contactResult" class="mt-3"></div>
            `);
        }
    }
    if (module === "senior") {

        if (feature.includes("Medicine")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Medicine Reminder</h2>
                <input id="medicineName" placeholder="Medicine Name" class="border p-2 w-full mb-2 rounded">
                <input id="medicineTime" type="time" class="border p-2 w-full mb-2 rounded">
                <button onclick="setMedicineReminder()" class="bg-purple-600 text-white px-4 py-2 rounded">
                    Set Reminder
                </button>
                <div id="medicineResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Health")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Health Risk Checker</h2>
                <input id="bp" placeholder="Blood Pressure" class="border p-2 w-full mb-2 rounded">
                <input id="sugar" placeholder="Sugar Level" class="border p-2 w-full mb-2 rounded">
                <button onclick="checkHealth()" class="bg-red-600 text-white px-4 py-2 rounded">
                    Check
                </button>
                <div id="healthResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Pension")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Pension Finder</h2>
                <input id="ageInput" placeholder="Enter Age" class="border p-2 w-full mb-2 rounded">
                <button onclick="findPension()" class="bg-green-600 text-white px-4 py-2 rounded">
                    Check
                </button>
                <div id="pensionResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Emergency")) {
            alert("🚨 Emergency Alert Sent!");
        }

        if (feature.includes("Mental")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Mental Wellness</h2>
                <input id="moodInput" placeholder="How are you feeling?" class="border p-2 w-full mb-2 rounded">
                <button onclick="mentalSupport()" class="bg-blue-600 text-white px-4 py-2 rounded">
                    Get Support
                </button>
                <div id="mentalResult" class="mt-3"></div>
            `);
        }
    }
    if (module === "working") {

        if (feature.includes("Salary")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Salary Predictor</h2>
                <input id="experience" placeholder="Years of Experience" class="border p-2 w-full mb-2 rounded">
                <select id="education" class="border p-2 w-full mb-2 rounded">
                    <option value="bachelors">Bachelors</option>
                    <option value="masters">Masters</option>
                    <option value="phd">PhD</option>
                </select>
                <button onclick="predictSalary()" class="bg-purple-600 text-white px-4 py-2 rounded">
                    Predict
                </button>
                <div id="salaryResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Career")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Career Growth Plan</h2>
                <input id="careerField" placeholder="Your Field" class="border p-2 w-full mb-2 rounded">
                <button onclick="getCareerPlan()" class="bg-green-600 text-white px-4 py-2 rounded">
                    Get Plan
                </button>
                <div id="careerResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Rights")) {
            fetch(`${API}/api/working/rights`)
            .then(res => res.json())
            .then(data => {
                openModal(`
                    <h2 class="text-xl font-bold mb-4">Workplace Rights</h2>
                    <ul class="list-disc pl-5">
                        ${data.rights.map(r => `<li>${r}</li>`).join("")}
                    </ul>
                `);
            });
        }

        if (feature.includes("Financial")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Financial Planning</h2>
                <input id="incomeInput" placeholder="Monthly Income" class="border p-2 w-full mb-2 rounded">
                <button onclick="getFinanceAdvice()" class="bg-blue-600 text-white px-4 py-2 rounded">
                    Get Advice
                </button>
                <div id="financeResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Stress")) {
            fetch(`${API}/api/working/stress`)
            .then(res => res.json())
            .then(data => alert(data.message));
        }
    }
    // ================= MENOPAUSE =================
    if (module === "menopause") {

        if (feature.includes("Symptom")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Symptom Tracker</h2>

                <input id="hotFlashes" placeholder="Hot Flashes (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="nightSweats" placeholder="Night Sweats (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="moodSwings" placeholder="Mood Swings (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="sleepQuality" placeholder="Sleep Quality (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="bonePain" placeholder="Bone Pain (1-5)" class="border p-2 w-full mb-2 rounded">

                <button onclick="saveMenopause()" 
                    class="bg-purple-600 text-white px-4 py-2 rounded">
                    Save
                </button>
            `);
        }

        if (feature.includes("Risk")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Menopause Risk Assessment</h2>

                <input id="hotFlashes" placeholder="Hot Flashes (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="nightSweats" placeholder="Night Sweats (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="moodSwings" placeholder="Mood Swings (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="sleepQuality" placeholder="Sleep Quality (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="bonePain" placeholder="Bone Pain (1-5)" class="border p-2 w-full mb-2 rounded">

                <button onclick="checkMenopauseRisk()" 
                    class="bg-red-600 text-white px-4 py-2 rounded">
                    Assess Risk
                </button>

                <div id="riskResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Nutrition"))
        {
            openModal
            (`
                <h2 class="text-xl font-bold mb-4">Menopause Nutrition Guide</h2>

                <select id="nutritionLevel" class="border p-2 w-full mb-3 rounded">
                    <option value="">Select Symptom Severity</option>
                    <option value="mild">Mild Symptoms</option>
                    <option value="moderate">Moderate Symptoms</option>
                    <option value="severe">Severe Symptoms</option>
                </select>

                <button onclick="getMenopauseNutrition()" 
                    class="bg-green-600 text-white px-4 py-2 rounded">
                    Get Nutrition Plan
                </button>

                <div id="nutritionResult" class="mt-3"></div>
            `);
        }

        if (feature.includes("Mental")) 
        {
            openModal
            (`
                <h2 class="text-xl font-bold mb-4">Menopause Mental Support</h2>

                <textarea id="mentalInput"
                    placeholder="How are you feeling today?"
                    class="border p-2 w-full mb-3 rounded"></textarea>

                <button onclick="getMenopauseSupport()"
                    class="bg-purple-600 text-white px-4 py-2 rounded">
                    Get Support
                </button>

                <div id="mentalResult" class="mt-3"></div>
            `);
        }
    }  
    // ================= POSTPARTUM =================
    if (module === "postpartum") {

        if (feature.includes("Health")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Postpartum Health Log</h2>

                <input id="painLevel" type="number" placeholder="Pain Level (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="sleepHours" type="number" placeholder="Sleep Hours" class="border p-2 w-full mb-2 rounded">
                <input id="breastfeedingCount" type="number" placeholder="Breastfeeding Count" class="border p-2 w-full mb-2 rounded">
                <textarea id="journalEntry" placeholder="Daily Notes" class="border p-2 w-full mb-2 rounded"></textarea>

                <button onclick="savePostpartumLog()" 
                    class="bg-pink-600 text-white px-4 py-2 rounded">
                    Save Log
                </button>

                <div id="postpartumResult"></div>
            `);
        }

        if (feature.includes("Depression")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Postpartum Depression Risk</h2>

                <input id="moodScore" type="number" placeholder="Mood (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="anxietyScore" type="number" placeholder="Anxiety (1-5)" class="border p-2 w-full mb-2 rounded">
                <input id="energyScore" type="number" placeholder="Energy (1-5)" class="border p-2 w-full mb-2 rounded">

                <button onclick="checkPostpartumRisk()"
                    class="bg-red-600 text-white px-4 py-2 rounded">
                    Check Risk
                </button>

                <div id="postpartumRiskResult"></div>
            `);
        }

        if (feature.includes("Recovery")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Recovery Dashboard</h2>
                <div id="recoveryOutput">Recovery data will show here.</div>
            `);
        }

        if (feature.includes("Care")) {
            openModal(`
                <h2 class="text-xl font-bold mb-4">Postpartum Care Guide</h2>
                <ul class="list-disc pl-5">
                    <li>Rest as much as possible</li>
                    <li>Maintain iron-rich diet</li>
                    <li>Monitor mood changes</li>
                    <li>Consult doctor if severe bleeding or pain</li>
                </ul>
            `);
        }
    }
}

// =======================
// API CALLS
// =======================
function getMenopauseSupport() {

    const moodInput = document.getElementById("mentalInput");
    const resultDiv = document.getElementById("mentalResult");

    if (!moodInput || !resultDiv) {
        console.log("Mental elements not found");
        return;
    }

    const mood = moodInput.value.toLowerCase().trim();

    if (!mood) {
        resultDiv.innerHTML =
            `<p class="text-red-600">Please describe how you feel</p>`;
        return;
    }

    let message = "";

    if (mood.includes("anxious") || mood.includes("stress")) {
        message = "🧘 Practice deep breathing and meditation daily.";
    }
    else if (mood.includes("sad") || mood.includes("low")) {
        message = "💜 You are not alone. Consider talking to a counselor or trusted person.";
    }
    else if (mood.includes("angry") || mood.includes("irritated")) {
        message = "🌿 Try relaxation exercises and reduce caffeine.";
    }
    else {
        message = "🌸 Maintain positive habits and regular sleep routine.";
    }

    resultDiv.innerHTML =
        `<div class="bg-purple-50 border p-3 rounded text-purple-700">
            ${message}
        </div>`;
}
function getMenopauseNutrition() {

    const level = document.getElementById("nutritionLevel").value;
    const resultDiv = document.getElementById("nutritionResult");

    if (!level) {
        resultDiv.innerHTML =
            `<p class="text-red-600">Please select symptom severity</p>`;
        return;
    }

    let advice = "";

    if (level === "mild") {
        advice = `
        ✔ Increase calcium (milk, curd, almonds)  
        ✔ Add leafy greens  
        ✔ Stay hydrated  
        ✔ Light exercise daily
        `;
    }
    else if (level === "moderate") {
        advice = `
        ✔ High calcium + Vitamin D  
        ✔ Omega-3 foods (flax seeds, walnuts)  
        ✔ Reduce caffeine & spicy food  
        ✔ Include soy products
        `;
    }
    else {
        advice = `
        ✔ Consult doctor for supplements  
        ✔ Iron-rich foods  
        ✔ Magnesium for sleep  
        ✔ Strict bone-health diet
        `;
    }

    resultDiv.innerHTML =
        `<div class="bg-green-50 border p-3 rounded text-green-700 whitespace-pre-line">
            ${advice}
        </div>`;
}
async function analyzeGrowth() {

    const heightVal = document.getElementById("height").value;
    const weightVal = document.getElementById("weight").value;
    const ageVal = document.getElementById("age").value;

    if (!heightVal || !weightVal || !ageVal) {
        alert("Please fill all fields");
        return;
    }

    const res = await fetch(`${API}/api/girl/ai-growth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            height: heightVal,
            weight: weightVal,
            age: ageVal
        })
    });

    const data = await res.json();

    document.getElementById("growthResult").innerText =
        `BMI: ${data.bmi}, Category: ${data.category}`;
}


async function saveVaccination() {
    const res = await fetch(`${API}/api/girl/vaccination`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            childName: childName.value,
            parentPhone: parentPhone.value,
            vaccineName: vaccineName.value,
            dueDate: dueDate.value
        })
    });
    alert("Vaccination saved 💜");
}

async function recommendSchool() {

    const cityInput = document.getElementById("location").value.trim();
    const resultDiv = document.getElementById("schoolResult");

    if (!cityInput) {
        resultDiv.innerText = "Please enter a city name.";
        return;
    }

    const city = cityInput.toLowerCase();

    let school = "";

    if (city.includes("mumbai")) {
        school = "Podar International School – Mumbai";
    }
    else if (city.includes("bangalore") || city.includes("bengaluru")) {
        school = "National Public School – Bangalore";
    }
    else if (city.includes("delhi")) {
        school = "Delhi Public School – Delhi";
    }
    else if (city.includes("hyderabad")) {
        school = "Chirec International School – Hyderabad";
    }
    else if (city.includes("chennai")) {
        school = "DAV Public School – Chennai";
    }
    else if (city.includes("kolkata")) {
        school = "South Point School – Kolkata";
    }
    else if (city.includes("pune")) {
        school = "Bishop's School – Pune";
    }
    else {
        school = `Nearest CBSE affiliated school in ${cityInput}.`;
    }

    resultDiv.innerText = school;
}


async function checkScheme() {
    const res = await fetch(`${API}/api/girl/scheme`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ income: income.value })
    });
    const data = await res.json();
    document.getElementById("schemeResult").innerText = data.scheme;
}

async function triggerEmergency() {
    await fetch(`${API}/api/girl/emergency`, { method: "POST" });
    alert("Emergency Alert Sent 🚨");
}

// =======================
// STUDENT FUNCTIONS
// =======================

async function savePeriod() {
    const token = localStorage.getItem("token");

    await fetch(`${API}/api/student/period/save`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            lastPeriodDate: lastPeriod.value,
            cycleLength: cycleLength.value
        })
    });

    alert("Period Saved");
}


async function predictPeriod() {

    const lastDate = document.getElementById("lastPeriod").value;
    const cycle = parseInt(document.getElementById("cycleLength").value);

    if (!lastDate || !cycle) {
        document.getElementById("periodResult").innerHTML =
            `<p class="text-red-500 font-semibold">Please enter date and cycle length</p>`;
        return;
    }

    // Calculate next period date locally
    const date = new Date(lastDate);
    date.setDate(date.getDate() + cycle);

    const formatted = date.toDateString(); 
    // Example: Fri Mar 20 2026

    document.getElementById("periodResult").innerHTML =
        `<p class="text-green-600 font-semibold">
            Next Period: ${formatted}
        </p>`;
}


async function findScholarship() {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API}/api/student/scholarship/find`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            field: field.value,
            marks: marks.value,
            income: income.value,
            state: state.value
        })
    });

    const data = await res.json();

    document.getElementById("scholarshipResult").innerText =
        data.scholarships?.map(s => s.name).join(", ") || "No scholarships found";
}

async function askAI() {

    const token = localStorage.getItem("token");
    const input = document.getElementById("aiInput").value.trim();
    const resultBox = document.getElementById("aiResult");

    if (!input) {
        resultBox.innerHTML =
            `<p class="text-red-500">Please enter a question.</p>`;
        return;
    }

    resultBox.innerHTML =
        `<p class="text-gray-500">Thinking...</p>`;

    try {

        const res = await fetch(`${API}/api/student/career/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ message: input })  // ✅ FIXED HERE
        });

        const data = await res.json();

        resultBox.innerHTML =
            `<div class="bg-green-50 border border-green-300 p-3 rounded text-green-700">
                ${data.reply || data.message}
            </div>`;

    } catch (error) {
        resultBox.innerHTML =
            `<p class="text-red-500">AI service not available</p>`;
    }
}

// =======================
// MODAL
// =======================
function openModal(contentHTML) {
    modalContent.innerHTML = contentHTML;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeModal() {
    modal.classList.add("hidden");
}

// Load Girl by default
window.onload = () => switchTab("girl");
async function calculateWeek() {

    const token = localStorage.getItem("token");
    const lmpDate = document.getElementById("lmpDate").value;

    const res = await fetch(`${API}/api/motherhood/calculate-week`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ lmpDate })
    });

    const data = await res.json();

    console.log("Motherhood API Response:", data);

    document.getElementById("weekResult").innerHTML =
        `Week ${data.currentWeek} - ${data.trimester}`;
}
async function getNutrition() {

    const token = localStorage.getItem("token");
    const week = document.getElementById("pregWeek").value;

    const res = await fetch(`${API}/api/motherhood/nutrition`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ week })
    });

    const data = await res.json();

    document.getElementById("nutritionResult").innerHTML =
        `<div class="bg-green-50 border p-3 rounded text-green-700">
            ${data.advice}
        </div>`;
}
async function findHospital() {

    const token = localStorage.getItem("token");
    const city = document.getElementById("motherCity").value;

    const res = await fetch(`${API}/api/motherhood/hospital`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ city })
    });

    const data = await res.json();

    document.getElementById("hospitalResult").innerHTML =
        `<span class="text-blue-600 font-semibold">
            ${data.hospital}
        </span>`;
}
async function startScreamDetection() {

    const statusDiv = document.getElementById("screamStatus");

    try {

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const microphone = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();

        microphone.connect(analyser);
        analyser.fftSize = 256;

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        statusDiv.innerHTML = "🎤 Listening...";

        function detect() {

            analyser.getByteFrequencyData(dataArray);

            let volume = dataArray.reduce((a, b) => a + b) / dataArray.length;

            if (volume > 80) {  // 🔥 sensitivity threshold

                statusDiv.innerHTML = 
                    `<span class="text-red-600">
                        🚨 SCREAM DETECTED! Sending SOS...
                    </span>`;

                triggerSOSFromScream();

                return; // stop detection
            }

            requestAnimationFrame(detect);
        }

        detect();

    } catch (err) {
        statusDiv.innerHTML = 
            `<span class="text-red-500">
                Microphone access denied.
            </span>`;
    }
}
async function triggerSOSFromScream() {

    const sosButton = document.getElementById("sosButton");

    if (sosButton) {
        sosButton.classList.remove("bg-gray-200");
        sosButton.classList.add("bg-red-600", "text-white");
        sosButton.innerText = "🚨 SOS ACTIVATED";
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        const locationLink =
            `https://www.google.com/maps?q=${lat},${lng}`;

        await fetch(`${API}/api/safety/sos-call`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userName: "SHE360 User",
                locationLink
            })
        });

        alert("🚨 Emergency Calls Initiated!");
    });
}
async function setMedicineReminder() {

    const res = await fetch(`${API}/api/senior/medicine`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            medicineName: medicineName.value,
            time: medicineTime.value
        })
    });

    const data = await res.json();

    document.getElementById("medicineResult").innerText = data.message;
}


async function checkHealth() {
  const response = await fetch("http://localhost:5000/api/senior/health-check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      bp: document.getElementById("bp").value,
      sugar: document.getElementById("sugar").value
    })
  });

  const result = await response.json();

  document.getElementById("healthResult").innerText =
    `BP: ${result.bpStatus} | Sugar: ${result.sugarStatus}`;
}

async function findPension() {

    const res = await fetch(`${API}/api/senior/pension`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            age: ageInput.value
        })
    });

    const data = await res.json();

    document.getElementById("pensionResult").innerText = data.scheme;
}


async function mentalSupport() {

    const res = await fetch(`${API}/api/senior/mental`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            mood: moodInput.value
        })
    });

    const data = await res.json();

    document.getElementById("mentalResult").innerText = data.message;
}
async function predictSalary() {

    const res = await fetch(`${API}/api/working/salary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            experience: experience.value,
            education: education.value
        })
    });

    const data = await res.json();
    document.getElementById("salaryResult").innerText = data.predictedSalary;
}


async function getCareerPlan() {

    const res = await fetch(`${API}/api/working/career`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            field: careerField.value
        })
    });

    const data = await res.json();
    document.getElementById("careerResult").innerText = data.roadmap;
}


async function getFinanceAdvice() {

    const res = await fetch(`${API}/api/working/finance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            income: incomeInput.value
        })
    });

    const data = await res.json();
    document.getElementById("financeResult").innerText = data.advice;
}

async function saveEmergencyContact() {

    const name = document.getElementById("contactName").value;
    const phone = document.getElementById("contactPhone").value;

    if (!name || !phone) {
        alert("Please fill all fields");
        return;
    }

    try {

        const res = await fetch(`${API}/api/safety/save-contact`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contactName: name,
                contactPhone: phone
            })
        });

        const data = await res.json();

        document.getElementById("contactResult").innerHTML =
            `<p class="text-green-600 font-semibold">${data.message}</p>`;

    } catch (err) {
        alert("Failed to save contact");
    }
}

document.addEventListener("DOMContentLoaded", function () {

  const fakeCallBtn = document.getElementById("fakeCallBtn");
  const fakeCallScreen = document.getElementById("fakeCallScreen");
  const ringtone = document.getElementById("ringtone");
  const connectSound = document.getElementById("connectSound");
  const acceptCall = document.getElementById("acceptCall");
  const rejectCall = document.getElementById("rejectCall");
  const callTimer = document.getElementById("callTimer");

  let timerInterval;
  let seconds = 0;

  function startTimer() {
    callTimer.classList.remove("hidden");
    timerInterval = setInterval(() => {
      seconds++;
      const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
      const secs = String(seconds % 60).padStart(2, "0");
      callTimer.innerText = `${mins}:${secs}`;
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    callTimer.innerText = "00:00";
    callTimer.classList.add("hidden");
  }

  async function startFakeCall() {

    fakeCallScreen.classList.remove("hidden");

    // Phone vibration simulation
    if (navigator.vibrate) {
      navigator.vibrate([500, 300, 500, 300, 500]);
    }

    try {
      await ringtone.play();
    } catch (err) {
      console.log("Audio blocked");
    }

    try {
      await document.documentElement.requestFullscreen();
    } catch (err) {}
  }

  async function acceptFakeCall() {

    ringtone.pause();
    ringtone.currentTime = 0;

    if (connectSound) {
      connectSound.play();
    }

    startTimer();
  }

  async function closeFakeCall() {

    ringtone.pause();
    ringtone.currentTime = 0;

    stopTimer();

    fakeCallScreen.classList.add("hidden");

    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }
  }

  if (fakeCallBtn) fakeCallBtn.addEventListener("click", startFakeCall);
  if (acceptCall) acceptCall.addEventListener("click", acceptFakeCall);
  if (rejectCall) rejectCall.addEventListener("click", closeFakeCall);

});
async function submitPostpartum() {
  const data = {
    userId: document.getElementById("pp-userId").value,
    painLevel: Number(document.getElementById("pp-pain").value),
    sleepHours: Number(document.getElementById("pp-sleep").value),
    breastfeedingCount: Number(document.getElementById("pp-breastfeeding").value),
    moodScore: Number(document.getElementById("pp-mood").value),
    journalText: document.getElementById("pp-journal").value,
    answers: [1,2,1,2,1,2,1,2,1,2] // sample EPDS
  };

  const response = await fetch("http://localhost:5000/api/motherhood/postpartum/log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await response.json();

  document.getElementById("pp-result").innerText =
    "Risk Level: " + result.riskLevel;
}
async function loadDashboard() {
  const userId = document.getElementById("pp-userId").value;

  const response = await fetch(
    `http://localhost:5000/api/motherhood/postpartum/dashboard/${userId}`
  );

  const data = await response.json();

  document.getElementById("pp-dashboard").innerHTML = `
    <p>Total Logs: ${data.totalLogs}</p>
    <p>Average Mood: ${data.averageMood}</p>
    <p>Average Sleep: ${data.averageSleep}</p>
    <p>High Risk Count: ${data.highRiskCount}</p>
    <p>Latest Risk: ${data.latestRisk}</p>
  `;
}
async function loadLifecycleScore() {
  const userId = document.getElementById("pp-userId").value;

  const response = await fetch(
    `http://localhost:5000/api/motherhood/lifecycle-score/${userId}`
  );

  const data = await response.json();

  document.getElementById("lifecycle-score").innerText =
    data.lifecycleScore + " / 100";
}
async function getVideoToken() {
  const userId = document.getElementById("pp-userId").value;

  const response = await fetch(
    "http://localhost:5000/api/motherhood/postpartum/video-token",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId })
    }
  );

  const data = await response.json();

  document.getElementById("video-status").innerText =
    "Video token generated successfully!";
}
async function loadEducation() {
  const response = await fetch(
    "http://localhost:5000/api/motherhood/postpartum/education"
  );

  const data = await response.json();

  let content = "";

  data.topics.forEach(topic => {
    content += `<p><strong>${topic.title}</strong>: ${topic.content}</p>`;
  });

  document.getElementById("education-section").innerHTML = content;
}
async function sendSOS() {

    try {

        navigator.geolocation.getCurrentPosition(async (position) => {

            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const locationLink = `https://www.google.com/maps?q=${lat},${lng}`;

            const response = await fetch(`${API}/api/safety/sos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userName: "SHE360 User",
                    locationLink: locationLink,
                    emergencyContacts: ["+91YOURVERIFIEDNUMBER"]
                })
            });

            const data = await response.json();

            alert(data.message || "🚨 SOS Sent Successfully!");

        });

    } catch (error) {
        alert("Failed to send SOS");
        console.error(error);
    }
}
async function recordAndSendToML() {

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const mediaRecorder = new MediaRecorder(stream);
    const chunks = [];

    mediaRecorder.ondataavailable = e => {
        chunks.push(e.data);
    };

    mediaRecorder.start();

    setTimeout(() => {
        mediaRecorder.stop();
    }, 3000);

    mediaRecorder.onstop = async () => {

        const blob = new Blob(chunks, { type: "audio/wav" });

        const formData = new FormData();
        formData.append("audio", blob);

        const response = await fetch(`${API}/api/safety/ml-scream`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        console.log("ML Response:", data);

        if (data.distress) {
            alert("🚨 ML Detected Distress!");
            triggerSOSFromScream();
        } else {
            alert("Sound detected but not emergency.");
        }
    };
}
// ======================================
// SECRET VOICE TRIGGER SYSTEM
// ======================================

let savedSecretWord = "";
let recognition;
let listeningSecret = false;

function saveSecretWord() {

    const word = document.getElementById("secretWord").value.trim().toLowerCase();

    if (!word) {
        alert("Enter a secret word");
        return;
    }

    savedSecretWord = word;
    localStorage.setItem("she360_secret_word", word);

    alert("Secret word saved securely 💜");
}

function startSecretListening() {

    if (listeningSecret) return;

    savedSecretWord = localStorage.getItem("she360_secret_word");

    if (!savedSecretWord) {
        alert("Please set secret word first");
        return;
    }

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech recognition not supported in this browser.");
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
        listeningSecret = true;
        document.getElementById("secretStatus").innerHTML =
            "🎤 Listening for secret word...";
    };

    recognition.onresult = (event) => {

        const transcript =
            event.results[event.results.length - 1][0].transcript
                .toLowerCase();

        console.log("Heard:", transcript);

        if (transcript.includes(savedSecretWord)) {

            document.getElementById("secretStatus").innerHTML =
                `<span class="text-red-600 font-bold">
                    🚨 SECRET WORD DETECTED!
                </span>`;

            recognition.stop();
            listeningSecret = false;

            triggerSOSFromScream();
        }
    };

    recognition.onerror = (event) => {
        console.log("Speech error:", event.error);
    };

    recognition.start();
}
async function saveMenopause() {

    await fetch(`${API}/api/menopause/log`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            hotFlashes: Number(hotFlashes.value),
            nightSweats: Number(nightSweats.value),
            moodSwings: Number(moodSwings.value),
            sleepQuality: Number(sleepQuality.value),
            bonePain: Number(bonePain.value)
        })
    });

    alert("Symptoms saved 🌸");
}

async function checkMenopauseRisk() {

    const hot = Number(document.getElementById("hotFlashes")?.value) || 0;
    const night = Number(document.getElementById("nightSweats")?.value) || 0;
    const mood = Number(document.getElementById("moodSwings")?.value) || 0;
    const sleep = Number(document.getElementById("sleepQuality")?.value) || 0;
    const bone = Number(document.getElementById("bonePain")?.value) || 0;

    const res = await fetch(`${API}/api/menopause/risk`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            hotFlashes: hot,
            nightSweats: night,
            moodSwings: mood,
            sleepQuality: sleep,
            bonePain: bone
        })
    });

    const data = await res.json();

    document.getElementById("riskResult").innerHTML =
        `<div class="text-lg font-bold mt-2">
            Risk Level: ${data.riskLevel}
        </div>
        <div class="text-sm text-gray-600 mt-1">
            ${data.recommendation}
        </div>`;
}
async function getMenopauseSupport() {

    const moodInput = document.getElementById("mentalInput");
    const resultDiv = document.getElementById("mentalResult");

    if (!moodInput || !resultDiv) {
        console.log("Elements not found");
        return;
    }

    const mood = moodInput.value.toLowerCase().trim();

    if (!mood) {
        resultDiv.innerHTML =
            `<p class="text-red-600">Please describe how you feel</p>`;
        return;
    }

    let message = "";

    if (mood.includes("anxious") || mood.includes("stress")) {
        message = "🧘 Practice deep breathing and meditation daily.";
    }
    else if (mood.includes("sad") || mood.includes("low")) {
        message = "💜 You are not alone. Consider talking to a counselor or trusted person.";
    }
    else if (mood.includes("angry") || mood.includes("irritated")) {
        message = "🌿 Try relaxation exercises and reduce caffeine.";
    }
    else {
        message = "🌸 Maintain positive habits and regular sleep routine.";
    }

    resultDiv.innerHTML =
        `<div class="bg-purple-50 border p-3 rounded text-purple-700">
            ${message}
        </div>`;
}
function savePostpartumLog() {

    const pain = Number(document.getElementById("painLevel").value);
    const sleep = Number(document.getElementById("sleepHours").value);
    const feed = Number(document.getElementById("breastfeedingCount").value);

    if (!pain || !sleep || !feed) {
        document.getElementById("postpartumResult").innerHTML =
            `<p class="text-red-600">Please fill all fields</p>`;
        return;
    }

    document.getElementById("postpartumResult").innerHTML =
        `<p class="text-green-600 font-semibold">
            Log saved successfully 💜
        </p>`;
}
function checkPostpartumRisk() {

    const mood = Number(document.getElementById("moodScore").value);
    const anxiety = Number(document.getElementById("anxietyScore").value);
    const energy = Number(document.getElementById("energyScore").value);

    if (!mood || !anxiety || !energy) {
        document.getElementById("postpartumRiskResult").innerHTML =
            `<p class="text-red-600">Fill all fields</p>`;
        return;
    }

    const score = mood + anxiety + energy;

    let risk = "";

    if (score <= 6) risk = "Low Risk";
    else if (score <= 10) risk = "Moderate Risk";
    else risk = "High Risk — Consult Doctor Immediately";

    document.getElementById("postpartumRiskResult").innerHTML =
        `<div class="text-lg font-bold mt-2">
            ${risk}
        </div>`;
}