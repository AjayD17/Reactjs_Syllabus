const course1 = "HTML";
function Course(props) {
  const styles = {
    backgroundColor: "green",
  };
  return (
    <div style={styles}>
      <h3>{course1}</h3>
      <h3>{props.name}</h3>
      <h3>{props.price}</h3>
      <p>This is code HTML course</p>
    </div>
  );
}

export default Course;
