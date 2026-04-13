import { useState } from 'react';
import TankSelector from '../components/TankSelector';
import MaterialSelector from '../components/MaterialSelector';
import DecorationSelector from '../components/DecorationSelector';
import checkSpillage from '../utils/calculate';

export default function Home() {
  const [tankSize, setTankSize] = useState(0);
  const [materials, setMaterials] = useState([]);
  const [decorations, setDecorations] = useState([]);
  const [message, setMessage] = useState('');

  const addMaterial = (material) => {
    setMaterials([...materials, material]);
  };

  const addDecoration = (decoration) => {
    setDecorations([...decorations, decoration]);
  };

  const totalMaterials = [...materials, ...decorations];
  const spillageMessage = checkSpillage(tankSize, totalMaterials);

  return (
    <div>
      <h1>Fish Tank Designer</h1>
      <TankSelector setTankSize={setTankSize} />
      <MaterialSelector addMaterial={addMaterial} />
      <DecorationSelector addDecoration={addDecoration} />
      <div>
        <h3>Tank Summary</h3>
        <div>
          <strong>Total Materials Weight:</strong> {totalMaterials.reduce((total, item) => total + item.mass, 0)} kg
        </div>
        <div>{spillageMessage}</div>
      </div>
    </div>
  );
}