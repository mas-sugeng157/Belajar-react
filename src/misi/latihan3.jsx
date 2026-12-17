import {useState, useEffect} from 'react'
export default function Misi3(){
    const [inputHuruf, SetinputHuruf] = useState('')
    const [hasilPosting, setHasilPosting] = useState(false);

    let teks = "";
    let background;
    let kondisiPosting = true;
    const Jumlah_Huruf = 150 - inputHuruf.length;
    if(Jumlah_Huruf <= 0 ){
        kondisiPosting = false
        teks = "batas teks habis!"
        background = 'bg-green-200'
    }
    else if(Jumlah_Huruf <= 20 ){
            kondisiPosting = true
            teks = "peringatan, Hurufmu tinggal sedikit!"
             background = 'bg-red-200'
        
        
            }
            else if(Jumlah_Huruf <= 150){
                teks =  "pratinjau postingan anda!"
                
                background= "bg-red-200"
                kondisiPosting = true
        
    }
    function Hapus(){
        SetinputHuruf('')
    }

    const Posting = () => {
  if(inputHuruf.trim() === ""){
    alert("belum ada postingan")
    return
    }
    setHasilPosting(inputHuruf);
    SetinputHuruf("")
    }
    return(
        <div className='flex justify-center' >
            <div>
                <textarea value={inputHuruf} onChange={(e) => SetinputHuruf(e.target.value)} placeholder="masukkan data" >
                </textarea>
                <p className= {`${background} px-8 py-4`}>{teks}</p>

                <div>
                    <p>{Jumlah_Huruf}</p>
                    <div>
                        <button disabled={kondisiPosting === !kondisiPosting} onClick={Posting}>Posting</button>
                        <button onClick={Hapus}>Hapus</button>
                    </div>
                </div>
            </div>
            {hasilPosting !== "" &&(
                <div>
                    alert("Status Terkirim")
                    <p>{hasilPosting}</p>
                </div>
            )}
        </div>

    )}
