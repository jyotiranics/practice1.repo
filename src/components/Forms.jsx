import { useState } from 'react'
import { collection, addDoc } from "firebase/firestore";
import { DBNAME2, FIRESTORE } from '../../firebase.config';

function Forms() {
    const [inputs, setInputs] = useState({
        username: "",
        age: "",
        college: "",
        address: ""
    })

    const handleSubmit = async (e) => {
        e.preventDefault();
        const docRef = await addDoc(collection(FIRESTORE, DBNAME2), inputs);
        if(docRef.id){
            alert("Submitted")
        }else{
            console.log(error);
            
        }
            
    }

    const handleInputs = (e) => {
        const { name, value } = e.target

        setInputs(prev => {
            return {
                ...prev,
                [name]: value
            }
        })

    }
    return (
        <div>
            <input type="text" onChange={handleInputs} value={inputs.username} name="username" placeholder='Your name' />
            <input type="text" onChange={handleInputs} value={inputs.age} name="age" placeholder='age' />
            <input type="text" onChange={handleInputs} value={inputs.college} name="college" placeholder='college name' />
            <input type="text" onChange={handleInputs} value={inputs.address} name="address" placeholder='Address' />


            <button onClick={handleSubmit}>Submit</button>
        </div>
    )
}

export default Forms