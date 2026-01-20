# 🇮🇳 India’s Digital Identity Stress Map

A policy-grade analytical dashboard that visualizes operational and security stress on India’s Aadhaar infrastructure using publicly available, aggregated data.

---

 Overview

India’s Digital Identity Stress Map identifies regions where Aadhaar systems face increasing pressure due to:

- Population migration and demographic updates  
- Rising enrolment and authentication demand  
- Exposure to cybercrime in high-usage regions  

The platform provides **scenario-based insights** to support proactive governance and infrastructure planning.

---

 Objectives

- Highlight regions with compounded digital identity stress
- Compare current stress with future scenario stress
- Identify emerging risk zones using Δ Change analysis
- Translate data insights into actionable indicators

---

 Data Sources

All data used is **public, aggregated, and privacy-safe**:

- Aadhaar demographic update statistics  
- Aadhaar enrolment and authentication data  
- Internal migration datasets (state-level)  
- NCRB cybercrime statistics  
- Birth and enrolment trend datasets  

---

 Methodology
 
 Data Processing
- Cleaning and normalization using Python (Pandas)
- State-level aggregation
- Standardized naming across datasets

### Stress Index
The composite stress index is defined as:Stress Index =(Migration Score × Aadhaar Update Rate)+(Authentication Load × Cybercrime Rate)

This formulation captures **compounding operational and security pressure**.

> Note: The index is correlation-based and intended for comparative analysis only.

---

 Platform Features

- Interactive choropleth map (Leaflet.js)
- Scenario views:
  - Current Stress
  - Future Stress Zone
  - Δ Change
- State-level drill-down
- Supporting bar charts (Chart.js)
- Aadhaar centre traffic estimation
- Key insights section for interpretation

---

 Tech Stack

| Component | Technology |
|--------|-----------|
| Data Processing | Python, Pandas |
| Frontend | HTML, CSS, JavaScript |
| Mapping | Leaflet.js, OpenStreetMap |
| Charts | Chart.js |
| Data Format | CSV, GeoJSON |

---

Project Structure

digital-identity-stress-map/
│
├── index.html
├── dashboard.html
│
├── assets/
│ ├── css/
│ ├── js/
│ └── images/
│
└── data/
├── state_master.csv
└── india_states.geojson


---

How to Run Locally

1. Clone the repository
2. Open the folder in VS Code
3. Start **Live Server** on `index.html`
4. Navigate to the dashboard via the UI

---

Impact & Applicability

- Supports proactive Aadhaar infrastructure planning
- Helps identify capacity and security reinforcement needs
- Improves citizen service experience through load awareness
- Scalable to district-level or real-time data integration

---

Disclaimer

This project uses only aggregated public data.  
No personal or sensitive information is collected, processed, or displayed.

---

 License

This project is intended for research, policy analysis, and hackathon demonstration purposes.


