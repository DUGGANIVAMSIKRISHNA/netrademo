//========================
// clock
//========================

function updateClock()
{
    const clock = document.getElementById("clock");

    if(clock)
    {
        clock.textContent = new Date().toLocaleTimeString();

    }
}

updateClock();
setInterval(updateClock, 1000);
// ================= PART 5: ROVER DATA =================
// Sample data for six campus rovers. Distances are in kilometres.
const rovers = [
    { id: "R-01", zone: "Library", status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
    { id: "R-02", zone: "Admin Block", status: "Online", battery: 78, temperature: 35, sonar: 95, speed: 0.9, distance: 1.8 },
    { id: "R-03", zone: "R&D Block", status: "Online", battery: 65, temperature: 38, sonar: 140, speed: 1.5, distance: 3.1 },
    { id: "R-04", zone: "Hostel Gate", status: "Online", battery: 84, temperature: 33, sonar: 110, speed: 1.1, distance: 2.0 },
    { id: "R-05", zone: "Food Court", status: "Online", battery: 48, temperature: 41, sonar: 75, speed: 0.7, distance: 1.5 },
    { id: "R-06", zone: "Sports Arena", status: "Online", battery: 89, temperature: 31, sonar: 160, speed: 1.3, distance: 2.8 }
];

// Select the first rover by default. History will be used in Part 7.
let selectedRover = rovers[0];
let historyData = [];


// ================= PART 5: FLEET MANAGEMENT =================
function renderFleet() {
    const body = document.getElementById("fleet-body");
    if (!body) return;

    // Read the search text and clear previous rows.
    const search = document.getElementById("rover-search").value.toLowerCase();
    body.innerHTML = "";

    // Filter by ID or zone and create a row for each match.
    rovers.filter(rover =>
        rover.id.toLowerCase().includes(search) ||
        rover.zone.toLowerCase().includes(search)
    ).forEach(rover => {
        const row = document.createElement("tr");

        // Highlight the selected rover.
        if (rover.id === selectedRover.id) {
            row.classList.add("selected-row");
        }

        // Insert data from the built-in sample array.
        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery.toFixed(0)}%</td>
            <td>${rover.temperature.toFixed(1)}°C</td>
            <td>${rover.sonar.toFixed(0)} cm</td>
            <td>${rover.speed.toFixed(1)} m/s</td>
        `;

        // Select a rover when its row is clicked.
        row.addEventListener("click", () => {
            selectedRover = rover;
            renderFleet();
        });

        body.appendChild(row);
    });
}

// ================= PART 5: DASHBOARD STATISTICS =================
function updateDashboard() {
    // Count online rovers, calculate average battery and total distance.
    const online = rovers.filter(rover => rover.status === "Online").length;
    const averageBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;
    const distance = rovers.reduce((sum, rover) => sum + rover.distance, 0);

    document.getElementById("online-count").textContent = `${online} / ${rovers.length}`;
    document.getElementById("average-battery").textContent = averageBattery.toFixed(0) + "%";
    document.getElementById("distance").textContent = distance.toFixed(1) + " km";

    // Open Alerts will be implemented in Part 10.
    renderFleet();
}

// ================= PART 5: EVENTS =================
// Refresh table on every search input; initialize dashboard on page load.
document.getElementById("rover-search").addEventListener("input", renderFleet);
window.addEventListener("load", updateDashboard);