import { useEffect, useState } from "react";

function UserGreeting() {
  const [name, setName] = useState("Alex");
  useEffect(() => {
    console.log(name);
  }, [name]);
  return (
    <div>
      <p>Hello {name}!</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}

export default UserGreeting;
