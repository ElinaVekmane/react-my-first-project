import { useState, useEffect } from "react";
import "./App.css";
import User from "./components/User";

function App() {
  const [users, setUsers] = useState([]);
  console.log(users);

  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch(
        "https://raw.githubusercontent.com/cederdorff/race/master/data/users.json"
      );
      const data = await response.json();
      console.log(data);
      setUsers(data);
    }
    fetchUsers();
  }, []);

  return (
    <div className="app">
      <h1>My first commit of my first React App</h1>
      <section className="grid">
        {users.map(user => (
          <User key={user.id} name={user.name} mail={user.mail} image={user.image} />
        ))}
      </section>
    </div>
  );
}

export default App;
