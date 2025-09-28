import React, { useState, useEffect } from 'react'

const Body = () => {
  const [colors, setColors] = useState([]);

  const generateColor = () => {
    let letters = "0123456789ABCDEF";
    let color = '#';
    for (let i = 0; i < 6; i++) {
      let randomNumber = Math.floor(Math.random() * 16);
      color += letters[randomNumber]
    }
    return color;
  }

  const getNewColorPalette = () => {
    let local_color = [];
    for (let i = 0; i < 6; i++) {
      local_color[i] = generateColor();
    }
    setColors(local_color);
  };

  const handleKeyDown = (e) => {
    if(e.code === 'Space') {
      e.preventDefault(); // ✅ prevent page scroll
      getNewColorPalette();
    }
  }

  useEffect(()=> {
    document.addEventListener('keydown', handleKeyDown);
    return ()=> (
      document.removeEventListener('keydown', handleKeyDown) // ✅ lowercase
    )
  },[])

  useEffect(() => {
    getNewColorPalette();
  }, [])

  return (
    <div className='h-[94vh] flex flex-row justify-between w-full'>
      {colors.map((color, index) => (
        <Div key={index} color={color} index={index} colors={colors} setColors={setColors} generateColor={generateColor}/>
      ))}
    </div>
  )
}

const Div = ({ color, index, colors, setColors, generateColor }) => {
  const handleClick = () => {
    const newColors = [...colors];
    newColors[index] = generateColor();
    setColors(newColors);
    navigator.clipboard.writeText(newColors[index]);
  };

  return (
    <div 
      style={{ backgroundColor: color }}
      onClick={handleClick}
      className='w-full bg-red-500 mx-2 rounded-md my-3 hover:shadow-lg transition duration-150 flex flex-col items-center justify-end py-14 cursor-pointer'>
      <h1 className='bg-primary/20 px-6 py-2 rounded-md hover:bg-primary/30 transition duration-300'>
        {color}
      </h1>
    </div>
  )
}

export default Body
