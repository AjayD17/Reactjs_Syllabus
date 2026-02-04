import useFetch from "./FetchHook";

function Applicationsss() {
  const { data, error } = useFetch("https://jsonplaceholder.typicode.com/users");

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {data.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Applicationsss;
