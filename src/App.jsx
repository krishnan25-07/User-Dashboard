import { useState, useEffect, useMemo } from "react";
import fetchUsers from "./api/userApi";
import UserCard from "./components/UserCard";
import "./styles/App.css";


function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() =>{
      fetchUsers()
       .then((data) => {
        setUsers(data);
        setLoading(false);
       })
       .catch((error) => {
        console.error(error);

        setError("Failed to load users.");
        setLoading(false);
       });
  },[]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
     user.name
      .toLowerCase()
    .includes(search.toLowerCase()) 
    );
  }, [users, search]);

  if(loading){
    return <h2>Loading....</h2>;
  }

  if(error){
    return <h2>{error}</h2>;
  }

  return (
    <div className="app">
      <h1>User Dashboard</h1>

      <input 
         type="text"
         placeholder="🔍 Search by name..."
         value={search}
         onChange={(event) => setSearch(event.target.value)}
      />

      <div className="users-container">
        {filteredUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
          />
        ))}
      </div>
    </div>
  );

}

export default App;