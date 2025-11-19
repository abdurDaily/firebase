import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

function App() {
  
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  
  let submitHandler = (e) => {
    e.preventDefault();

    const auth = getAuth();

    createUserWithEmailAndPassword(auth, email, password)
     .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log(user);
        
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // ..
      });
  };

  return (
    <>
      <form action="" onSubmit={submitHandler}>
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          value={email}
          placeholder="email"
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          value={password}
          placeholder="password"
        />
        <button type="submit">submit</button>
      </form>
    </>
  );
}

export default App;
