import { useState } from 'react';

const DecorationSelector = ({ addDecoration }) => {
  const [decoration, setDecoration] = useState('filter');
  const [amount, setAmount] = useState(1);

  const handleDecorationChange = (e) => {
    setDecoration(e.target.value);
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
  };

  const calculateMass = () => {
    const massPerUnit = decoration === 'filter' ? 3 : decoration === 'plant' ? 1 : 0.5;
    return amount * massPerUnit;
  };

  return (
    <div>
      <h2>Select Decoration</h2>
      <select onChange={handleDecorationChange}>
        <option value="filter">Filter</option>
        <option value="plant">Plant</option>
        <option value="rock">Rock</option>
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
      <button onClick={() => addDecoration({ name: decoration, mass: calculateMass() })}>
        Add Decoration
      </button>
    </div>
  );
};

export default DecorationSelector;