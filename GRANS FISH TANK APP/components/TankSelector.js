import { useState } from 'react';

const TankSelector = ({ setTankSize }) => {
  const [shape, setShape] = useState('cube');
  const [dimensions, setDimensions] = useState({ length: 20, width: 20, height: 20 });

  const handleShapeChange = (e) => setShape(e.target.value);

  const handleDimensionChange = (e) => {
    setDimensions({
      ...dimensions,
      [e.target.name]: e.target.value,
    });
  };

  const calculateVolume = () => {
    const { length, width, height } = dimensions;
    return length * width * height; // Volume in cubic units
  };

  return (
    <div>
      <h2>Select Tank Shape</h2>
      <select onChange={handleShapeChange}>
        <option value="cube">Cube</option>
        <option value="rectangle">Rectangle</option>
        <option value="cylinder">Cylinder</option>
      </select>
      <h3>Enter Dimensions (in cm)</h3>
      <input
        type="number"
        name="length"
        value={dimensions.length}
        onChange={handleDimensionChange}
        placeholder="Length"
      />
      <input
        type="number"
        name="width"
        value={dimensions.width}
        onChange={handleDimensionChange}
        placeholder="Width"
      />
      <input
        type="number"
        name="height"
        value={dimensions.height}
        onChange={handleDimensionChange}
        placeholder="Height"
      />
      <div>
        <strong>Tank Volume:</strong> {calculateVolume()} cubic cm
      </div>
      <button onClick={() => setTankSize(calculateVolume())}>Set Tank Size</button>
    </div>
  );
};

export default TankSelector;