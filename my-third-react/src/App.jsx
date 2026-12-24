import { Suspense } from 'react';
import './App.css';
import Hero from './compenents/Hero/Hero';
import Navbar from './compenents/Navbar/Navbar';
import PricingOptions from './compenents/PricingOptions/PricingOptions';
import ResultsChart from './compenents/ResultsChart/ResultsChart';
import axios from 'axios';
import MarksChart from './compenents/MarksChart/MarksChart';

const pricings = fetch('../public/pricingData.json').then((res) => res.json());
const marksPromise = axios.get('../public/markData.json');

function App() {
  return (
    <>
      <header>
        <Navbar></Navbar>
        <Hero></Hero>
      </header>
      <main>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <PricingOptions pricings={pricings}></PricingOptions>
        </Suspense>

        <ResultsChart></ResultsChart>

        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense>
      </main>
    </>
  )
}

export default App
