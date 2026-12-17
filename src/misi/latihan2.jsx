import { useState } from "react";
export default function Misi2_Awalan(){
    const [inputValue, setInputValue] = useState('');
    const [items, setItems] = useState(["beras", "Telur"])
    const tambah_barang = () => {
        if(inputValue.trim () === "")return;
        setItems([...items, inputValue])
        setInputValue("")
    }

    return(
        <div>
        <div>
            <input placeholder="Isi Data..." type="text" 
            value={inputValue} onChange={(event) => setInputValue(event.target.value)}/>
            <button className="w-32 bg-orange-200" onClick={tambah_barang}>Tambah</button>
        </div>
        <ul>
            {items.map((item, index) =>(
                <li key={index}> {item}</li>
            ))}
        </ul>
        </div>
    )
}