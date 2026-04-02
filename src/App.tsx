import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';

//  Main App component to showcase both
const App: React.FC = () => {
  return (
    <div>
      <Greeting name="Afees" />
      <Counter />
    </div>
  );
};

export default App;
