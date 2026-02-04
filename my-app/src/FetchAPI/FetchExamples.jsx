import FetchJSON from "./FetchJSON";
import FetchText from "./FetchText";
import FetchBlob from "./FetchBlob";
import FetchArrayBuffer from "./FetchArrayBuffer";
import FetchFormData from "./FetchFormData";

function FetchExamples() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🧠 Fetch API - All Response Methods Example</h2>
      <FetchJSON />
      <FetchText />
      <FetchBlob />
      <FetchArrayBuffer />
      <FetchFormData />
    </div>
  );
}

export default FetchExamples;
