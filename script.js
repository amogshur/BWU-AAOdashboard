let records = [];

const buildingChart = new Chart(
  document.getElementById("buildingChart"),
  {
    type: "bar",
    data: { labels: [], datasets: [{ label: "Observations", data: [] }] }
  }
);

const departmentChart = new Chart(
  document.getElementById("departmentChart"),
  {
    type: "bar",
    data: { labels: [], datasets: [{ label: "Observations", data: [] }] }
  }
);

const timeChart = new Chart(
  document.getElementById("timeChart"),
  {
    type: "line",
    data: { labels: [], datasets: [{ label: "Observations", data: [] }] }
  }
);

document.getElementById("dataForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const entry = {
    date: date.value,
    time: time.value,
    observer: observer.value,
    mobile: mobile.value,
    building: building.value,
    room: room.value,
    person: person.value,
    department: department.value,
    issue: issue.value,
    upload: upload.value,
    actionDate: actionDate.value,
    actionHOD: actionHOD.value,
    remarkDean: remarkDean.value
  };

  records.push(entry);
  updateCharts();
  this.reset();
});

function updateCharts() {

  const groupCount = key => {
    const map = {};
    records.forEach(r => map[r[key]] = (map[r[key]] || 0) + 1);
    return map;
  };

  // Building chart
  const buildings = groupCount("building");
  buildingChart.data.labels = Object.keys(buildings);
  buildingChart.data.datasets[0].data = Object.values(buildings);
  buildingChart.update();

  // Department chart
  const departments = groupCount("department");
  departmentChart.data.labels = Object.keys(departments);
  departmentChart.data.datasets[0].data = Object.values(departments);
  departmentChart.update();

  // Date chart
  const dates = groupCount("date");
  timeChart.data.labels = Object.keys(dates);
  timeChart.data.datasets[0].data = Object.values(dates);
  timeChart.update();
}
