import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import Title from "../Components/Title/Title";
import 'bootstrap/dist/css/bootstrap.min.css';
import './LearnMore.css'







const universityData = {
  Achievements: [
    { title: "Award 1", description: "Won National Science Award.", img: "https://upload.wikimedia.org/wikipedia/commons/0/09/L%E2%80%99Or%C3%A9al_Prize_for_Women_in_Science_Awards_Ceremony.jpg" },
    { title: "Award 2", description: "International Coding Competition Winner.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTloFEBeD2BuSyvSeiKz_hhDpy7z9_SpLC9eg&s" },
    { title: "Award 3", description: "Best Research Paper 2025.", img: "https://media.licdn.com/dms/image/v2/D5622AQHaLTpR2nm-nQ/feedshare-shrink_800/B56ZnXl8u2KMAg-/0/1760258675861?e=2147483647&v=beta&t=JsihsYxwtFXCcL3eDXECRVInhlhLMY1ypJY3PyEpzxM" },
    { title: "Award 4", description: "Sports Championship 2025.", img:" https://www.tribuneindia.com/sortd-service/imaginary/v22-01/jpg/large/high?url=dGhldHJpYnVuZS1zb3J0ZC1wcm8tcHJvZC1zb3J0ZC9tZWRpYWFlZGY5NjYwLTFhYTUtMTFmMC1iY2RjLTBmZmVkNTI2NGUxZS5qcGc= " },
    { title: "Award 5", description: "Cultural Fest Best Performer.", img: "https://media.licdn.com/dms/image/v2/C5612AQHAHwW5KHZSCg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1520122320389?e=2147483647&v=beta&t=05f1UWPH6-0DWjVn8imG6qPWaEr0ZFalVLIBbJnKW9w" },
  ],
  Placements: [
    { title: "Cognizant", description: "100+ students placed.", img: "https://www.globsyn.edu.in/wp-content/uploads/2025/09/gbs-placements-2025.png" },
    { title: "Capgemini", description: "120+ students recruited.", img: "https://img.freepik.com/premium-photo/diverse-group-young-people-standing-school-classroom-smiling-happily-camera-holding-test-certificates-copy-space_236854-30517.jpg" },
    { title: "Accenture", description: "80 students selected.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYnwgmBBAWlzZdZ_V05ImKIa6f_fieHG_onw&s" },
    { title: "Amazon", description: "90 students hired.", img: "https://oidigitalinstitute.com/wp-content/uploads/2025/03/Enhancing-International-Student-Recruitment-The-Power-of-Pathways-1024x569.png" },
    { title: "Tata Consultancy Services (TCS)", description: "110 students offered jobs.", img: "https://media.istockphoto.com/id/517533336/photo/college-student-interviews-at-job-fair.jpg?s=612x612&w=0&k=20&c=ZNPBkBERFvBPnV1I3d9NM-wyAzIYr9LldJStFB0q8f0=" },
  ],
  Labs: [
    { title: "Computer Lab", description: "High-end computers for coding & research.", img: "https://t3.ftcdn.net/jpg/06/99/54/86/360_F_699548683_PFzyOp06BDjQU3MTCpAaQTMF8jGvvXZE.jpg" },
    { title: "Physics Lab", description: "Experiments with modern equipment.", img: "https://manascollege.com/wp-content/uploads/2018/05/LABORATORIES-Physics-350x300.jpg" },
    { title: "Chemistry Lab", description: "Safe and advanced chemical labs.", img: "https://chemistry.providence.edu/files/2021/01/406947_Providence-College-0043Tara-edit.jpg" },
    { title: "Biotech Lab", description: "Research in biology and genetics.", img: "https://www.alameencollege.org/chursagr/2020/02/16.jpg" },
    { title: "AI Lab", description: "Artificial Intelligence and ML experiments.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGtq33mgfT4VZC1TC9ZEpI5yJm8-CkDQIUFg&s" },
  ],
};

// Reusable card component
const InfoCard = ({ title, description, img }) => (
  <div className="col-md-3 mb-4">
    <div className="card h-100 info-card text-center">
      <img src={img} className="card-img-top" alt={title} />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
      </div>
    </div>
  </div>
);

// Category section using Title component
const CategorySection = ({ category, items }) => (
  <div className="my-5">
    <Title subTitle="Our Top 5 Recognitions" title={category} /> {/* Reusing Title component */}
    <div className="row justify-content-center">
      {items.map((item, index) => (
        <InfoCard key={index} title={item.title} description={item.description} img={item.img} />
      ))}
    </div>
  </div>
);

const UniversityInfoPage = () => {
  return (
    <div>
      <Navbar />

      <div className="container">
        {Object.entries(universityData).map(([category, items], index) => (
          <CategorySection key={index} category={category} items={items} />
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default UniversityInfoPage;
