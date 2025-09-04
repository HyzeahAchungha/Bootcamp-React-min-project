import { useState } from "react"
import Child from "./child"

const Parent = () => {
    // const [count, setCount]=useState(0)
    const [message, setMessage] = useState("");

    // Function to receive data from child
    const handleDataFromChild = (data) => {
        setMessage(data);
    };

    // const HandleClick=()=>{
    //     setCount(count+1)
    // }
    return (
        <div>
            <h1>Parent Component</h1>
            <p>Message from Child: {message}</p>
            <Child sendDataToParent={handleDataFromChild} />
            {/* <button  onClick={()=>{setCount(count+1)}}>Add</button>
            <p>my count is {count}</p> */}
        </div>
    )
}
export default Parent