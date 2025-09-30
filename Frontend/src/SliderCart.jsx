import React from 'react'
// import slick slider and css files
// npm install react-slick slick-carousel
// slick slider ka use slider banane k liye kiya jata hai
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
// image import
import img1 from './images1.png'
import img2 from './images2.png' 
import img3 from './images3.png'
import img4 from './images4.png'



function SliderCart() {

    const settings = {
        dots: true,
        arrow:true,
        infinite: true, 
        speed: 500,
        slidesToShow: 2,
        
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        // responsive breakpoints for 
        // different screen sizes(mobile,tablet,desktop)
        breakpoints: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,       
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,  
                    initialSlide: 2
                }
            },
        ]

    }
  return (
    <div>
       
   <div className='container mt-5'>
    <Slider {...settings}>
        {/* first images */}
        <div>
            <img src={img1} alt='slider1'
             className='img-fluid rounded '/>
        </div> 
           {/*  second image */}
           <div>
            <img src={img2} 
            className='img-fluid rounded'/>
        </div> 
           {/*  third image */} 
              <div>
            <img src={img3} alt='slider1' 
            className='img-fluid rounded'/>
        </div> 
           {/*  fourth image */} 
              <div> 
            <img src='https://m.media-amazon.com/images/I/61jLiCovtPL._SX3000_.jpg' alt='slider1' className='img-fluid rounded'/> 
            </div>

    </Slider>

    </div>
    </div>
  )
}

export default SliderCart