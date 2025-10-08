import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { AUTH } from "../firebase.config";

import React from 'react'
import Forms from "./components/Forms";

function APP() {
  const provider = new GoogleAuthProvider();


  const handleSignIn = () => {
    signInWithPopup(AUTH, provider)
      .then((result) => {
        const { displayName, email, emailVerified, uid, photoURL } = result.user
        const userData = {
          displayName, email, emailVerified, uid, photoURL
        }

        console.log(userData);



      }).catch((error) => {
        console.log(error);

      });
  }






  return (
    <div>
      <button onClick={handleSignIn}>Sign in with Google</button>
      <Forms/>
    </div>
  )
}



export default APP