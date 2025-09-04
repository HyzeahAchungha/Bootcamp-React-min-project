import { useState } from "react"
import Button from "./components/button"

const Header = () => {
    const [inp, setInp] = useState('')
    const [name, setName] = useState('')
    const DG = () => {
        setInp("");
        setName(inp);
    }



    return (
        <div>
            <h2>Hello Name</h2>
            <h2>Your Name is {name}</h2>
            <input type="text" onChange={(e) => setInp(e.target.value)}
                value={inp}
            />
            <button onClick={DG}>save</button>
        </div>
    )
}

export default Header