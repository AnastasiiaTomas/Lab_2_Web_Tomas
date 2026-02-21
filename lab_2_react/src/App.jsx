import Header from './components/Header';
import Objective from './components/Objective';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';

function App() {
  const appStyle = {
    backgroundColor: 'rgb(159, 200, 241)'
  };

  return (
    <div style={appStyle}>
      <Header />
      <Objective />
      <Experience />
      <Education />
      <Skills />
    </div>
  );
}

export default App;