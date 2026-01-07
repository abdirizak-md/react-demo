import { useState } from "react"

function ColorPicker() {

    const [color, setColor] = useState('#00ff00');
    const [copy, setCopy] = useState('copy');

    const [colors, setColors] = useState([]);


    const generateColor = () => {
    
        const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
        
        setColor(randomColor);

        setColors([...colors, color])

    }

    
    const handleCopy = () => {
        setCopy('copied')
        navigator.clipboard.writeText(color).then(() => {
            console.log('color copied to clipboard');            
        }).catch(err => {
            console.log('failed to copy the text: ', err);
            
        })
    }


    const deleteColor = (index) => {
        setColors(colors.filter((_, i) => i !== index))
    }

    return (
    <div className="flex justify-center items-center h-100 flex-col moha">
        <input type="color" name="color" id="color" value={color} onChange={(e) => setColor(e.target.value)} />

        <div className="bg-amber-50 text-2xl px-2 py-1 gap-2"> 

            <p>Selected Color: {color}</p> 

        </div>

        <div className="flex justify-between gap-4 my-3">
            <p className="bg-amber-500 cursor-default px-3 py-1 text-white" onClick={generateColor}>Generate Color</p>
            <p className="cursor-default bg-amber-400 px-3 py-1 text-white" onClick={handleCopy}>{copy}</p>
        </div>

        <div>
            <ul>
                {
                    colors.map((color, index) => (
                        <div className="flex my-3">
                            <input type="color" name="color" id="color" readOnly value={color} />
                            <li key={index}>{color}</li>
                            <button className="bg-red-500 px-3 mx-4 text-white rounded-lg" onClick={() => deleteColor(index)}>delete</button>
                        </div> 
                    ))
                }
            </ul>
        </div>
    </div>
  )
}

export default ColorPicker