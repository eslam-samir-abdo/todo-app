function FilterTabs({
  filter,
  onFilterChange,
  allCount,
  activeCount,
  doneCount,
}) {
  // لو إحنا واقفين على All نعلّم الزرار
  let allClassName = "tab";
  if (filter === "all") {
    allClassName = "tab active";
  }

  // لو إحنا واقفين على Active نعلّم الزرار
  let activeClassName = "tab";
  if (filter === "active") {
    activeClassName = "tab active";
  }

  // لو إحنا واقفين على Done نعلّم الزرار
  let doneClassName = "tab";
  if (filter === "done") {
    doneClassName = "tab active";
  }

  // لما ندوس على All
  function handleAllClick() {
    onFilterChange("all");
  }

  // لما ندوس على Active
  function handleActiveClick() {
    onFilterChange("active");
  }

  // لما ندوس على Done
  function handleDoneClick() {
    onFilterChange("done");
  }

  return (
    <div className="tabs">
      <button className={allClassName} onClick={handleAllClick}>
        All ({allCount})
      </button>
      <button className={activeClassName} onClick={handleActiveClick}>
        Active ({activeCount})
      </button>
      <button className={doneClassName} onClick={handleDoneClick}>
        Done ({doneCount})
      </button>
    </div>
  );
}

export default FilterTabs;
