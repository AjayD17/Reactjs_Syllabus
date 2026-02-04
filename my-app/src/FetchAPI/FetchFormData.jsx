import { useEffect, useState } from "react";

function FetchFormData() {
  const [formDataEntries, setFormDataEntries] = useState([]);

  useEffect(() => {
    const form = new FormData();
    form.append("username", "Ajay");
    form.append("email", "ajay@example.com");
    setFormDataEntries(Array.from(form.entries()));
  }, []);

  return (
    <div>
      <h3>5️⃣ FormData</h3>
      <ul>
        {formDataEntries.map(([key, value], i) => (
          <li key={i}>
            {key}: {value}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchFormData;
