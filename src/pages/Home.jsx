import React,{useEffect} from 'react'
import '../styles/Home.css'
import backgroundImage from '../background.png'
import shipImage1 from '../ship1.jpg'
import shipImage2 from '../ship2.jpg'
import shipImage3 from '../ship3.jpg'  
import shipImage4 from '../ship4.jpg'
import shipImage5 from '../ship5.jpg'
const shipImages = [
    { src: shipImage1, alt: "Ship1" },
    { src: shipImage2, alt: "Ship2" },
    { src: shipImage3, alt: "Ship3" },
    { src: shipImage4, alt: "Ship4" },
    { src: shipImage5, alt: "Ship5" }
];

const Home = () => {
    const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
    
    const slideDuration = 5000;
    useEffect(() => {
        const nextSlide=() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % shipImages.length);
        }
        const intervalId = setInterval(nextSlide, slideDuration);
        return () => clearInterval(intervalId);
    }, [slideDuration]);
    const goToSlide = (index) => {
        setCurrentImageIndex(index);
    }
    const [showPopup, setShowPopup] = React.useState(false);
    const HomeBackgroundStyle = {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
    };

    return (
    <section className='Home-container'style={HomeBackgroundStyle}>
    <div className='card-section'>
        <div className='glass-card'>
        <h1 >Global Import </h1>
        <h2> & Export</h2>
        <p>Your trusted partner for seamless Pacific Shipping and <br />logistics solutions across international waters.</p>
        <button className='btn2' onClick={()=> setShowPopup(true)}>
            Get Quote
            </button>
        {showPopup && (
            <div className='popup-overlay'>
                <div className='popup-content'>
                    <h2>Order Delivery</h2>
                    <p>Enter your delivery details below</p>
                    <form>
                        <label><h3>Address</h3></label>
                        <input type="text" placeholder='Enter your address' />
                        <label><h3>Delivery Notes (optional)</h3></label>
                        <input type="text" placeholder='Special instructions..' />
                        <h3><button type="submit" className='submit-btn'>
                            Submit Order
                        </button></h3>
                        <button type="button" className='close-btn' onClick={() => setShowPopup(false)}>Close
                        </button>
                    </form> 
                </div>
            </div>
        )}
    </div>
    </div>
    <div className='image-section'>
    <img
        src={shipImages[currentImageIndex].src}
        alt={shipImages[currentImageIndex].alt}
        className="ship-image"
      />
    </div>
    <div className='slider-dots'>
        {shipImages.map((_, index) => (
            <span
                key={index}
                className={`dot ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
            ></span>
        ))} 

    </div>
    </section>
  )
}

export default Home
