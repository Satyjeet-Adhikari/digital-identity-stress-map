let map;
let geojsonLayer;
let csvData = [];
let currentView = "scenario";
let currentMetric = "stress";
let stressChart, riskChart;

/* VALUE LOGIC */
function getValue(d) {
  if (!d) return 0;
  if (currentMetric === "stress") {
    if (currentView === "baseline") return d.stress_baseline;
    if (currentView === "scenario") return d.stress_scenario;
    if (currentView === "delta") return d.stress_delta;
  }
  return d[currentMetric] || 0;
}

function getColor(v) {
  return v > 1.4 ? "#7f0000" :
         v > 1.2 ? "#b30000" :
         v > 1.0 ? "#e34a33" :
         v > 0.8 ? "#fc8d59" :
         v > 0.6 ? "#fdbb84" :
                   "#fee8c8";
}

/* MAP STYLE */
function styleFeature(feature) {
  const stateName = feature.properties.NAME_1;
  const d = csvData.find(x => x.state === stateName);
  return {
    fillColor: getColor(getValue(d)),
    weight: 1,
    color: "#444",
    fillOpacity: 0.85
  };
}

function setView(v) {
  currentView = v;
  geojsonLayer.setStyle(styleFeature);
}

function setMetric(m) {
  currentMetric = m;
  geojsonLayer.setStyle(styleFeature);
}

/* CHARTS */
function drawCharts(d) {
  const ctx1 = document.getElementById("stressChart");
  const ctx2 = document.getElementById("riskChart");

  if (stressChart) stressChart.destroy();
  if (riskChart) riskChart.destroy();

  stressChart = new Chart(ctx1, {
    type: "bar",
    data: {
      labels: ["Migration", "Auth Load", "Cyber Risk"],
      datasets: [{
        data: [d.migration_score, d.auth_load, d.cyber_rate],
        backgroundColor: "#2563eb"
      }]
    },
    options: {
      responsive: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });

  riskChart = new Chart(ctx2, {
    type: "bar",
    data: {
      labels: ["Operational Stress", "Security Stress"],
      datasets: [{
        data: [
          d.migration_score * d.update_rate,
          d.auth_load * d.cyber_rate
        ],
        backgroundColor: "#1e40af"
      }]
    },
    options: {
      responsive: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

/* LOAD CSV → THEN INIT MAP (ONLY ONCE) */
fetch("data/state_master.csv")
  .then(r => r.text())
  .then(text => {
    csvData = text.trim().split("\n").slice(1).map(r => {
      const [
        state,migration_score,update_rate,auth_load,
        cyber_rate,capacity_score,
        stress_baseline,stress_scenario,stress_delta
      ] = r.split(",");

      return {
        state: state.trim(),
        migration_score:+migration_score,
        update_rate:+update_rate,
        auth_load:+auth_load,
        cyber_rate:+cyber_rate,
        stress_baseline:+stress_baseline,
        stress_scenario:+stress_scenario,
        stress_delta:+stress_delta
      };
    });

    const sel = document.getElementById("stateSelect");
    csvData.forEach(d => {
      const o = document.createElement("option");
      o.value = d.state;
      o.textContent = d.state;
      sel.appendChild(o);
    });

    sel.addEventListener("change", e => {
      const v = e.target.value;
      if (v === "ALL") {
        map.setView([22.5, 80], 5);
        return;
      }
      const d = csvData.find(x => x.state === v);
      if (d) drawCharts(d);
      geojsonLayer.eachLayer(l => {
        if (l.feature.properties.NAME_1 === v) {
          map.fitBounds(l.getBounds());
        }
      });
    });

    initMap();
    drawCharts(csvData[0]);
  });

/* MAP INIT — EXACTLY ONCE */
function initMap() {
  map = L.map("map").setView([22.5, 80], 5);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);

  fetch("data/india_states.geojson")
    .then(r => r.json())
    .then(geo => {
      geojsonLayer = L.geoJSON(geo, {
        style: styleFeature
      }).addTo(map);
    });
}
