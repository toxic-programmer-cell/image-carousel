import { useState, useEffect } from "react";
import "./App.css";
import { img } from "./constent";

function App() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handlePrev = () => {
    setActiveImageIndex(
      !activeImageIndex ? img.length - 1 : activeImageIndex - 1
    );
  };

  const handleNext = () => {
    setActiveImageIndex((activeImageIndex + 1) % img.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleNext();
    }, 3000);

    return () => clearTimeout(timer);
  }, [activeImageIndex]);

  return (
    <div className="App flex aling-center justify-center h-screen">
      <div className="flex aling-center justify-center">
        <div className="flex ">
          <button
            className="m-7 p-4 shadow-2xl bg-green-500 hover:bg-green-400 h-fit rounded"
            onClick={handlePrev}
          >
            Prev
          </button>
          {img.map((url, index) => (
            <div key={url} className="aling-center justify-center">
              <img
                className={`h-[400px] w-[500px] object-cover + ${
                  index === activeImageIndex ? "block" : "hidden"
                }`}
                src={url}
                alt="wallpaper"
              ></img>
            </div>
          ))}

          <button
            className="m-7 p-4 bg-green-500 hover:bg-green-400 h-fit rounded"
            onClick={handleNext}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
