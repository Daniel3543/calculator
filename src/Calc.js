import { useState } from 'react';

export default function Calc() {
  const [window, set_window] = useState(0);

  // Ավելացնել Հատ-Հատ;
  const btn_click = (event) => {
    const tiw = event.target.getAttribute("name");

    window === 0 ? set_window(tiw) : set_window(window.concat(tiw));
  }

  // Ջնջել Բոլորին;
  const all_clear = () => { 
    set_window(0);
  }

  // Ջնջել Հատ-Հատ Վերջից Սկսելով;
  const remove_last = () => {
    window.length > 1 ? set_window(window.slice(0, -1)) : set_window(0);
  }
  
  // Կատարել Ճշգրիտ Հաշվարկններ;
  const for_eval = () => {
    try {
      set_window(eval(window).toString());
    }
    catch {
      set_window("Error-404");
    }
  }

const fontsize = () => {
  const len = window.toString().length;

  if (len >= 51) {
    return "1px";
  } 
  if (len >= 44) {
    return "10px";
  }
  if (len >= 37) {
    return "20px";
  }
  if (len >= 30) {
    return "30px";
  }
  if (len >= 23) {
    return "40px";
  }
  if (len >= 16) {
    return "50px";
  }

  return "65px";
}

  return (
    <div className="container">
        <div className="calc_box">
            
            <div className="resultat">
              <p style={{ fontSize: fontsize() }}>{window}</p>
            </div>
            
            <div className="btns">
              <button          onClick={all_clear}>Ac</button>
              <button          onClick={remove_last}>C</button>
              <button name="1" onClick={btn_click}>1</button>
              <button name="2" onClick={btn_click}>2</button>
              <button name="3" onClick={btn_click}>3</button>
              <button name="4" onClick={btn_click}>4</button>
              <button name="5" onClick={btn_click}>5</button>
              <button name="6" onClick={btn_click}>6</button>
              <button name="7" onClick={btn_click}>7</button>
              <button name="8" onClick={btn_click}>8</button>
              <button name="9" onClick={btn_click}>9</button>
              <button name="0" onClick={btn_click}>0</button>
              <button name="+" onClick={btn_click}>+</button>
              <button name="-" onClick={btn_click}>-</button>
              <button name="*" onClick={btn_click}>X</button>
              <button name="/" onClick={btn_click}>/</button>
              <button          onClick={for_eval}>=</button>
            </div>

        </div>
    </div>
  )
}
