import React, { useState } from 'react';
import OffersPage from './OffersPage';
import { Link } from 'react-router-dom';
import HappyCustomers from './HappyCustomers';
const Home = () => {
  const [category, setCategory] = useState('Physical Therapy');

  const handleCategoryChange = (categoryName) => {
      setCategory(categoryName);
  };
  return (
    
    <div>
      {/* Header Section */}
      <header className="site-navbar" role="banner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-11 col-xl-4">
              <h1 className="mb-0 site-logo">
                <a href="index.html" className="text-white mb-0">
                  PhysicalTherapy<span className="text-primary">.</span>
                </a>
              </h1>
            </div>

            <div className="col-12 col-md-8 d-none d-xl-block">
              <nav className="site-navigation position-relative text-right" role="navigation">
                <ul className="site-menu js-clone-nav mr-auto d-none d-lg-block">
                  <li className="active">
                    <a href=""><span>Home</span></a>
                  </li>
                  <li className="has-children">
                    <a href="/OffersPage"><span>Services</span></a>
                  
                  </li>
                
              
                  <li>
                    <a href="/login"><span>Se connecter</span></a>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="d-inline-block d-xl-none ml-md-0 mr-auto py-3" style={{ position: 'relative', top: '3px' }}>
              <a href="#" className="site-menu-toggle js-menu-toggle text-white">
                <span className="icon-menu h3"></span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div
        className="site-blocks-cover overlay"
        style={{ backgroundImage: "url(/assets/images/hero_bg_1.jpg)" }}
        data-aos="fade"
        data-stellar-background-ratio="0.5"
      >
        <div className="container">
          <div className="row align-items-center justify-content-center text-center">
            <div className="col-md-10">
              <div className="row justify-content-center mb-4">
                <div className="col-md-10 text-center">
                  <h1 data-aos="fade-up" className="mb-5">
                    We give solutions to your fatigue <span className="typed-words"></span>
                  </h1>
                  <p data-aos="fade-up" data-aos-delay="100">
  <Link to="/login" className="btn btn-primary btn-pill">
    Get Started
  </Link>
</p>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

 {/* Quick Info Section */}
<div className="block-quick-info-2">
  <div className="container">
    <div className="block-quick-info-2-inner text-center">
      <div className="row justify-content-center">
        <div className="col-sm-6 col-md-6 col-lg-3 mb-3 mb-lg-0">
          <div className="d-flex quick-info-2">
            <span className="icon icon-home mr-3"></span>
            <div className="text">
              <strong className="d-block heading">Visit our Location</strong>
              <span className="excerpt">2875 Beechwood Drive</span>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-md-6 col-lg-3 mb-3 mb-lg-0">
          <div className="d-flex quick-info-2">
            <span className="icon icon-clock-o mr-3"></span>
            <div className="text">
              <strong className="d-block heading">Opening hours</strong>
              <span className="excerpt">Mon-Fri 7:AM - 5PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>



      {/* Add your new code here */}


{/* What We Offer Section */}
<div className="block-services-1 py-5">
        <div className="container">
          <div className="row">
            <div className="mb-4 mb-lg-0 col-sm-6 col-md-6 col-lg-3">
              <h3 className="mb-3">What We Offer</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia rerum, aliquid velit minima inventore ad consequatur accusamus dolor.</p>
              <p><a href="OffersPage" className="d-inline-flex align-items-center block-service-1-more"><span>See all services</span> <span className="icon-keyboard_arrow_right icon"></span></a></p>
            </div>
            <div className="mb-4 mb-lg-0 col-sm-6 col-md-6 col-lg-3">
              <div className="block-service-1-card">
                <a href="#" className="thumbnail-link d-block mb-4"><img src="/assets/images/img_1.jpg" alt="Image" className="img-fluid" /></a>
                <h3 className="block-service-1-heading mb-3"><a href="#">Physical Therapy</a></h3>
                <div className="block-service-1-excerpt"><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim odit molestias inventore, id sed, in harum tenetur earum.</p></div>
              
              </div>
            </div>
            <div className="mb-4 mb-lg-0 col-sm-6 col-md-6 col-lg-3">
              <div className="block-service-1-card">
                <a href="#" className="thumbnail-link d-block mb-4"><img src="/assets/images/img_2.jpg" alt="Image" className="img-fluid" /></a>
                <h3 className="block-service-1-heading mb-3"><a href="#">Chiropractic Therapy</a></h3>
                <div className="block-service-1-excerpt"><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim odit molestias inventore, id sed, in harum tenetur earum.</p></div>
              
              </div>
            </div>
            <div className="mb-4 mb-lg-0 col-sm-6 col-md-6 col-lg-3">
              <div className="block-service-1-card">
                <a href="#" className="thumbnail-link d-block mb-4"><img src="/assets/images/img_3.jpg" alt="Image" className="img-fluid" /></a>
                <h3 className="block-service-1-heading mb-3"><a href="#">Massage Therapy</a></h3>
                <div className="block-service-1-excerpt"><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim odit molestias inventore, id sed, in harum tenetur earum.</p></div>
               
              </div>
            </div>
          </div>
        </div>
      </div>





















      <div className="block-half-content-1 d-block d-lg-flex mt-5">
  <div
    className="block-half-content-img"
    style={{ backgroundImage: "url('/assets/images/hero_bg_1.jpg')" }}
  ></div>
  <div className="block-half-content-text bg-primary">
    <div className="block-half-content-text-inner">
      <h2 className="block-half-content-heading mb-4">Why Choose Us</h2>
      <div className="block-half-content-excerpt">
        <p className="lead">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut tenetur
          possimus nam totam, repellat expedita ullam amet velit.
        </p>
      </div>
    </div>

    <div className="block-counter-1 section-counter">
      <div className="row">
        <div className="col-sm-4">
          <div className="counter">
            <div className="number-wrap">
              <span className="block-counter-1-number" data-number="3">
                0
              </span>
              <span className="append">K</span>
            </div>
            <span className="block-counter-1-caption">Happy Customers</span>
          </div>
        </div>
        <div className="col-sm-4">
          <div className="counter">
            <div className="number-wrap">
              <span className="block-counter-1-number" data-number="7">
                0
              </span>
              <span className="append"></span>
            </div>
            <span className="block-counter-1-caption">Years of Experience</span>
          </div>
        </div>
        <div className="col-sm-4">
          <div className="counter">
            <div className="number-wrap">
              <span className="block-counter-1-number" data-number="100">
                0
              </span>
              <span className="append">%</span>
            </div>
            <span className="block-counter-1-caption">Satisfaction</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="site-section bg-light">
  <div className="container">
    <div className="row mb-5">
      <div className="col-md-12 text-center">
        <h2 className="site-section-heading text-center font-secondary">
          Our Special Offers
        </h2>
      </div>
    </div>
  </div>
  <div className="container">
    <div className="d-block d-lg-flex">
      <div className="half-wrap d-block d-md-flex">
        <div className="half bg-white d-block d-md-flex arrow-right">
          <div className="text">
            <h2>Physical Therapy</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Repellendus, unde!
            </p>
            <p>
       
            </p>
          </div>
        </div>
        <div
          className="half bg-img img"
          style={{ backgroundImage: "url('/assets/images/img_1.jpg')" }}
        ></div>
      </div>
      <div className="half-wrap d-block d-md-flex">
        <div className="half bg-white d-block d-md-flex arrow-right">
          <div className="text">
            <h2>Massage Therapy</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Repellendus, unde!
            </p>
            <p>
         
            </p>
          </div>
        </div>
        <div
          className="half bg-img img"
          style={{ backgroundImage: "url('/assets/images/img_2.jpg')" }}
        ></div>
      </div>
    </div>

    <div className="d-block d-lg-flex">
      <div className="half-wrap d-block d-md-flex">
        <div className="half bg-white d-block d-md-flex arrow-left order-md-2">
          <div className="text">
            <h2>Chiropractic Therapy</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Repellendus, unde!
            </p>
            <p>
      
            </p>
          </div>
        </div>
        <div
          className="half bg-img img"
          style={{ backgroundImage: "url('/assets/images/img_3.jpg')" }}
        ></div>
      </div>
      <div className="half-wrap d-block d-md-flex">
        <div className="half bg-white  d-block d-md-flex arrow-left order-md-2">
          <div className="text">
            <h2>Chiropractic Therapy</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Repellendus, unde!
            </p>
            <p>
             
            </p>
          </div>
        </div>
        <div
          className="half bg-img img"
          style={{ backgroundImage: "url('/assets/images/img_4.jpg')" }}
        ></div>
      </div>
    </div>
  </div>
</div>


<div className="mt-5 block-cta-1 primary-overlay" style={{ backgroundImage: "url('/assets/images/hero_bg_2.jpg')" }}>
      
    </div>
      

    </div>
    
  );
}

export default Home;
