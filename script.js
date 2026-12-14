```javascript
// ==========================================
// 1. NETRA DIGITAL CLOCK
// ==========================================

function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}


// ==========================================
// 2. ROVER DATA
// ==========================================

const rovers = [
    {
        id: "R-01",
        zone: "Library",
        status: "Online",
        battery: 92,
        temperature: 32,
        sonar: 120,
        speed: 1.2,
        distance: 2.4
    },
    {
        id: "R-02",
        zone: "Admin Block",
        status: "Online",
        battery: 78,
        temperature: 35,
        sonar: 95,
        speed: 0.9,
        distance: 1.8
    },
    {
        id: "R-03",
        zone: "R&D Block",
        status: "Online",
        battery: 65,
        temperature: 38,
        sonar: 140,
        speed: 1.5,
        distance: 3.1
    },
    {
        id: "R-04",
        zone: "Hostel Gate",
        status: "Online",
        battery: 84,
        temperature: 33,
        sonar: 110,
        speed: 1.1,
        distance: 2.0
    },
    {
        id: "R-05",
        zone: "Food Court",
        status: "Online",
        battery: 48,
        temperature: 41,
        sonar: 75,
        speed: 0.7,
        distance: 1.5
    },
    {
        id: "R-06",
        zone: "Sports Arena",
        status: "Online",
        battery: 89,
        temperature: 31,
        sonar: 160,
        speed: 1.3,
        distance: 2.8
    }
];

let selectedRover = rovers[0];


// ==========================================
// 3. RENDER FLEET TABLE
// ==========================================

function renderFleet() {

    const fleetBody = document.getElementById("fleet-body");
    const searchInput = document.getElementById("rover-search");

    if (!fleetBody) {
        console.error("Fleet table body not found!");
        return;
    }

    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    fleetBody.innerHTML = "";

    const filteredRovers = rovers.filter(rover =>
        rover.id.toLowerCase().includes(search) ||
        rover.zone.toLowerCase().includes(search)
    );

    if (filteredRovers.length === 0) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td colspan="7" style="text-align: center;">
                No matching rover found.
            </td>
        `;

        fleetBody.appendChild(row);
        return;
    }

    filteredRovers.forEach(rover => {

        const row = document.createElement("tr");

        if (rover.id === selectedRover.id) {
            row.classList.add("selected-row");
        }

        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}%</td>
            <td>${rover.temperature}°C</td>
            <td>${rover.sonar} cm</td>
            <td>${rover.speed.toFixed(1)} m/s</td>
        `;

        row.addEventListener("click", () => {
            selectedRover = rover;
            renderFleet();
        });

        fleetBody.appendChild(row);
    });
}


// ==========================================
// 4. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {

    const onlineCount = document.getElementById("online-count");
    const averageBatteryElement = document.getElementById("average-battery");
    const alertCountElement = document.getElementById("alert-count");
    const distanceElement = document.getElementById("distance");

    const onlineRovers = rovers.filter(
        rover => rover.status === "Online"
    ).length;

    const averageBattery = rovers.reduce(
        (total, rover) => total + rover.battery,
        0
    ) / rovers.length;

    const totalDistance = rovers.reduce(
        (total, rover) => total + rover.distance,
        0
    );

    const openAlerts = rovers.filter(
        rover => rover.battery < 50 || rover.temperature > 40
    ).length;

    if (onlineCount) {
        onlineCount.textContent =
            `${onlineRovers} / ${rovers.length}`;
    }

    if (averageBatteryElement) {
        averageBatteryElement.textContent =
            `${Math.round(averageBattery)}%`;
    }

    if (alertCountElement) {
        alertCountElement.textContent = openAlerts;
    }

    if (distanceElement) {
        distanceElement.textContent =
            `${totalDistance.toFixed(1)} km`;
    }

    renderFleet();
}


// ==========================================
// 5. SEARCH FUNCTIONALITY
// ==========================================

function initializeSearch() {

    const searchInput = document.getElementById("rover-search");

    if (searchInput) {
        searchInput.addEventListener("input", renderFleet);
    }
}


// ==========================================
// 6. INITIALIZE NETRA DASHBOARD
// ==========================================

function initializeDashboard() {

    updateClock();
    updateDashboard();
    initializeSearch();

    console.log("NETRA Dashboard Loaded Successfully!");
    console.log("Total Rovers:", rovers.length);
}


// ==========================================
// 7. PAGE LOAD
// ==========================================

document.addEventListener("DOMContentLoaded", initializeDashboard);

setInterval(updateClock, 1000);
```