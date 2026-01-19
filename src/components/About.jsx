
import abaoutImg from '../assets/about.jpeg';
import Title from './Title';

const About = () => {
  return (
   <section className='section' id='about'>
     <Title title= "About" subTitle="Us"  />

     <div className="section-center about-center">
        <div className="about-img">
            <img src={abaoutImg} alt="" className='about-photo' />
        </div>
        <arcticle className="about-info">
            <h3>Explore the Difference</h3>
            <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Impedit autem ratione, explicabo ex iusto sapiente ullam quam nesciunt ipsa earum delectus placeat sint consequatur maxime neque molestias culpa omnis fuga!
            </p>
            <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint dignissimos tenetur dolore maiores temporibus quas reprehenderit reiciendis eius beatae facilis. Minima sequi id omnis rem aperiam numquam delectus, tenetur dicta!
            </p>
            <a href="#" className='btn'> Daha Fazla</a>
        </arcticle>
     </div>
   </section>
  )
}

export default About