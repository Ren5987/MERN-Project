import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';

const MyCarousel = () => {
    return (
        <Carousel showArrows={false} showIndicators={false} showThumbs={false} autoPlay = {true}>
            <div>
                <img src="carousel\images (1)-1-1-square.jpeg" />
            </div>
            <div>
                <img src="carousel\images (2)-1-1-square.jpeg" />
            </div>
            <div>
                <img src="carousel\images (3)-1-1-square.jpeg" />
            </div>
            <div>
                <img src="carousel\images-1-1-square.jpeg" />
            </div>
            <div>
                <img src="public\carousel\uuQCypUTS92SzYZ6JMLiaG (1)-1-1-square.jpeg" />
            </div>
        </Carousel>
    )
}

export default MyCarousel