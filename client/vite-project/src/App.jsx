import { useEffect, useState } from "react";
import API from "./services/api";

function App() {

  const [message, setMessage] = useState("");
    const [users, setUsers] = useState([]);

  useEffect(() => {

    API.get("/api")
      .then(res => {
        setMessage(res.data.message);
      })
      

       // users MongoDB
    API.get("/api/users")
      .then(res => setUsers(res.data));

  }, []);

  return (
    <div>
      <h1>Application MERN</h1>
      <p>{message}</p>

      <h2>Users :</h2>

      {users.length === 0 ? (
        <p>Aucun utilisateur</p>
      ) : (
        users.map(user => (
          <p key={user._id}>
            {user.name} - {user.email}
          </p>
        ))
      )}
    </div>
  );
}

export default App;
