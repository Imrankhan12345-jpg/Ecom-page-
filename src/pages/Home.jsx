import { Card, CardMedia, CardContent, Typography } from "@mui/material";
import { NavLink } from "react-router";
import cars from "../data/Arrays";
import "./Home.css";
import { useEffect } from "react";

const Home = () => {

    useEffect(()=>{
        const savedCars = localStorage.getItem("AllCars")
        
        if(!savedCars){
            localStorage.setItem("AllCars",JSON.stringify(cars))
            console.log("Cars data saved to localStorage!")
        }
    })

    return (
        <div id="home-container">
            <h2 id="home-heading" data-aos="fade-down">Our Exclusive Cars</h2>

            <div id="cars-container">
                {cars.map((car, index) => (
                    // Har card par click karne se detail page par jayega
                    <NavLink 
                        to={`/car/${car.id}`} 
                        key={car.id} 
                        style={{ textDecoration: 'none' }}
                        data-aos="zoom-in-up"
                        data-aos-delay={index * 100} // Har card thori delay se animate hoga
                    >
                        <Card 
                            id={`car-card-${car.id}`}
                            className="car-card"
                        >
                            <CardMedia
                                component="img"
                                height="200"
                                image={car.image}
                                alt={car.name}
                                className="car-image"
                            />

                            <CardContent className="car-content">
                                <Typography variant="h6" className="car-title">
                                    {car.title}
                                </Typography>

                                <Typography variant="body2" className="car-name">
                                    {car.name}
                                </Typography>
                            </CardContent>
                        </Card>
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default Home;