import { NavLink, useParams } from "react-router";
import { Typography,Button,Container } from "@mui/material";
import cars from "../data/Arrays";
import './CarDetail.css'

const CarDetail =()=>{
    const { id } = useParams()
    const car = cars.find((c)=>{
       return c.id == parseInt(id)
    })

    if(!car){
        <Container style={{textAlign:"center",marginTop:"50px"}}>
            <Typography variant="h4">Car not found!</Typography>
            <Button component={NavLink} to="/home" variant="contained" style={{marginTop:"20px"}}>
            Back to Home
            </Button>
        </Container>
    }
    return(
        <div className="car-detail-container" data-aos="fade-in">
            <Button component={NavLink} to="/home" variant="outlined" className="back-btn">
                ← Back to Cars
            </Button>

            <div className="car-detail-content">
                <div className="car-detail-img-box" data-aos="fade-right">
                    <img src={car.image} alt={car.name} className="detail-img" />
                </div>

                <div className="car-detail-info" data-aos="fade-left">
                    <span className="detail-badge">{car.title}</span>
                    <h1>{car.name}</h1>
                    <h2 className="detail-price">{car.currency} ${car.price.toLocaleString("en-US")}</h2>
                    <p className="detail-desc">{car.description}</p>
                    
                    <Button variant="contained" color="primary" size="large" className="buy-btn">
                        Book Now / Inquire
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default CarDetail