import Navbar from '../Components/Navbar/Navbar'
import Hero from '../Components/Hero/Hero'
import Programs from '../Components/Programs/programs'
import Title from '../Components/Title/Title'
import About from '../Components/About/About'
import Campus from '../Components/Campus/Campus'
import Testimonial from '../Components/Testimonials/Testimonial'
import Contact from '../Components/Contact/Contact'
import Footer from '../Components/Footer/Footer'
import VideoPlayer from '../Components/VideoPlayer/VideoPlayer'
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scroller } from 'react-scroll';
const Home = ({ playState, setPlayState }) => {
  const location = useLocation();
    useEffect(() => {
    if (location.state?.scrollTo) {
      scroller.scrollTo(location.state.scrollTo, {
        smooth: true,
        offset: -200,
        duration: 500,
      });
    }
  }, [location]);
  return (
    <div>
      <Navbar />
      <Hero />

      <div className='container'>
        <Title subTitle='Our Programs' title='What We Offer' />
        <Programs />

        <About setPlayState={setPlayState} />

        <Title subTitle='Gallery' title='Campus Photos' />
        <Campus />

        <Title subTitle='TESTIMONIALS' title='What Students Says' />
        <Testimonial />

        <Title subTitle='Contact Us' title='Get In Touch' />
        <Contact />

        <Footer />
      </div>

      {playState && <VideoPlayer setPlayState={setPlayState} />}
    </div>
  )
}

export default Home
