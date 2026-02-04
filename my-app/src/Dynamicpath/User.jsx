import { useParams } from "react-router-dom";

const users = {
  1: { name: "Ajay", age: 24 },
  2: { name: "Thowfeek", age: 25 },
  3: { name: "Rahul", age: 22 },
};

function User() {
  const { id } = useParams(); // URL-la irundhu dynamic param edukkum
  const user = users[id];

  if (!user) {
    return <p>User not found</p>;
  }

  return (
    <div>
      <h2>User Details</h2>
      <p>ID: {id}</p>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
}

export default User;
