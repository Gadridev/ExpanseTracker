function getRangeDate(dateString) {
  const start = new Date(dateString);
  const end = new Date(dateString);
  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}
export default getRangeDate;
