// 뷰 토글 로직 (바닐라 JS)
const tableViewBtn = document.getElementById("tableViewBtn");
const graphViewBtn = document.getElementById("graphViewBtn");
const tableView = document.getElementById("tableView");
const graphView = document.getElementById("graphView");

function showTableView() {
  tableView.classList.add("active");
  graphView.classList.remove("active");

  tableViewBtn.classList.add("active");
  graphViewBtn.classList.remove("active");
}

function showGraphView() {
  graphView.classList.add("active");
  tableView.classList.remove("active");

  graphViewBtn.classList.add("active");
  tableViewBtn.classList.remove("active");
}

tableViewBtn.addEventListener("click", showTableView);
graphViewBtn.addEventListener("click", showGraphView);

