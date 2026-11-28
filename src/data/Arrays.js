import lamborghini from "../assets/lamborghini.jpg";
import tesla from "../assets/tesla.jpg";
import bmw from "../assets/bmw i8.jpg";
import nissan from "../assets/nissan-gtr.jpg";
import ferrari from "../assets/ferrari.jpg";
import porsche from "../assets/porsche.jpg";
import bugatti from "../assets/bugatti.png";
import astonMartin from "../assets/aston-martin.png"
import rollsRoyce from "../assets/rolls-royce.png";
import mclaren from "../assets/mclaren.png";
import koenigsegg from "../assets/koenigsegg.png";
import pagani from "../assets/pagani.png";

const cars = [
  {
    id: 1,
    name: "Lamborghini Aventador",
    title: "Luxury Sports Car",
    image: lamborghini,
    price: 500000, // USD
    currency: "USD",
    description: "An iconic V12 Italian masterpiece designed for ultimate speed, luxury, and breathtaking aerodynamics."
  },
  {
    id: 2,
    name: "Tesla Model 3",
    title: "Electric Luxury Car",
    image: tesla,
    price: 45000, // USD
    currency: "USD",
    description: "A fully electric sedan offering cutting-edge autopilot features, incredible acceleration, and futuristic design."
  },
  {
    id: 3,
    name: "BMW i8",
    title: "Hybrid Sports Car",
    image: bmw,
    price: 147000, // USD
    currency: "USD",
    description: "A futuristic plug-in hybrid sports car combining electric efficiency with thrilling sports car performance."
  },
  {
    id: 4,
    name: "Nissan GT-R",
    title: "High Performance Sports Car",
    image: nissan,
    price: 120000, // USD
    currency: "USD",
    description: "Legendary 'Godzilla' engineered for track dominance with a twin-turbo V6 engine and AWD control."
  },
  {
    id: 5,
    name: "Ferrari 488 GTB",
    title: "Italian Supercar",
    image: ferrari,
    price: 280000, // USD
    currency: "USD",
    description: "A mid-engine sports car delivering pure track-level thrills with unmatched Italian styling and roaring exhaust."
  },
  {
    id: 6,
    name: "Porsche 911",
    title: "Luxury Sports Car",
    image: porsche,
    price: 114000, // USD
    currency: "USD",
    description: "The benchmark of luxury sports cars, combining timeless rear-engine heritage with modern everyday drivability."
  },
  {
    id: 7,
    name: "Bugatti Chiron",
    title: "Ultra Hypercar",
    image: bugatti,
    price: 3300000,
    currency: "USD",
    description: "Powered by a quad-turbocharged W16 engine, the Bugatti Chiron is a symbol of extreme speed, unmatched luxury, and engineering perfection."
  },
  {
    id: 8,
    name: "Rolls-Royce Phantom",
    title: "Ultra-Luxury Sedan",
    image: rollsRoyce,
    price: 493000,
    currency: "USD",
    description: "The pinnacle of bespoke automotive luxury, offering a whisper-quiet V12 ride, starlight headliner, and handcrafted interior."
  },
  {
    id: 9,
    name: "McLaren P1",
    title: "Hybrid Hypercar",
    image: mclaren,
    price: 1150000,
    currency: "USD",
    description: "A limited-production British hybrid hypercar engineered using Formula 1 technology for blistering track performance."
  },
  {
    id: 10,
    name: "Aston-Martin-Valkyrie",
    title: "Track-Focused Hypercar",
    image: astonMartin,
    price: 3500000,
    currency: "USD",
    description: "Co-developed with Red Bull Racing, this naturally aspirated V12 hypercar delivers Formula 1 levels of downforce on the road."
  },
  {
    id: 11,
    name: "Koenigsegg Jesko",
    title: "Swedish Megacar",
    image: koenigsegg,
    price: 3000000,
    currency: "USD",
    description: "Built to break speed records, featuring a twin-turbo V8 producing up to 1,600 horsepower and a revolutionary 9-speed transmission."
  },
  {
    id: 12,
    name: "Pagani Huayra",
    title: "Exotic Italian Hypercar",
    image: pagani,
    price: 3400000,
    currency: "USD",
    description: "A rolling work of art crafted from carbon-titanium with active aerodynamics and a bespoke twin-turbo AMG V12 engine."
  }
];

export default cars;