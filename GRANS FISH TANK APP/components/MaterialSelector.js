import { useState } from 'react';

const MaterialSelector = ({ addMaterial }) => {
  const [material, setMaterial] = useState('gravel');
  const [amount, setAmount] = useState(1);

  const handleMaterialChange = (e) => {
    setMaterial(e.target.value);
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
  };

  const calculateMass = () => {
    const massPerUnit = material === 'gravel' ? 2 : material === 'sand' ? 1.5 : 1;
    return amount * massPerUnit;
  };

  return (
    <div>
      <h2>Select Material</h2>
      <select onChange={handleMaterialChange}>
        <option value="gravel">Gravel</option>
        <option value="sand">Sand</option>
        <option value="pebbles">Pebbles</option>
      </select>
      <h3>Amount</h3>
      <input
        type="number"
        value={amount}
        onChange={handleAmountChange}
        placeholder="Amount"
      />
      <div>
        <strong>Mass:</strong> {calculateMass()} kg
      </div>
      <button onClick={() => addMaterial({ name: material, mass: calculateMass() })}>
        Add Material
      </button>
    </div>
  );
};

export default MaterialSelector;