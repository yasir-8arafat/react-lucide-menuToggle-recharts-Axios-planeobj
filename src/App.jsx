
import { Suspense } from 'react';
import './App.css'
import NavBar from './Components/NavBar/NavBar'
import PricingOption from './Components/PricingOption/PricingOption';
import ResultChart from './Components/ResultCharts/ResultChart';
import ResultArea from './Components/ResultArea/ResultArea';
import axios from 'axios';
import MarksXos from './Components/MarksXos/MarksXos';

const fetchPrice = async () => {
  const res = await fetch("./PricingData.json")
  return res.json();
}

const pricePromise = fetchPrice();

const marksXosPromise = axios('./MarksData.json');

function App() {

  return (
    <>
      <header>
        <NavBar></NavBar>
      </header>
      <main>
        <Suspense fallback={<span className="loading loading-dots loading-lg"></span>}>
          <PricingOption pricePromise={pricePromise}></PricingOption>
        </Suspense>

        <Suspense fallback={<span className="loading loading-dots loading-lg"></span>}>
          <MarksXos marksXosPromise={marksXosPromise}></MarksXos>
        </Suspense>

        <ResultChart></ResultChart>
        <ResultArea></ResultArea>
      </main>
    </>
  )
}

export default App
