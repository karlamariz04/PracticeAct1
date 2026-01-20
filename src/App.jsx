import './App.css'
import './tailwind.css'
import PersonalInformation from './personalinformation';
import EducationalBackground from './EducationalBackground';

function App() {
  
  return (
<div>
    <PersonalInformation firstName="Karla Mariz" middleName="Malayo" lastName="Teraña"
         address="Paluan Occidental Mindoro" birthdate="04/06/2005"/>
    <p>
    <EducationalBackground elementary="Igsuso Elementary School" elementaryYear="2011-2017"
        juniorHigh="Occidental Mindoro National High School" juniorHighYear="2017-2021"
        seniorHigh="Occidental Mindoro National High School - Senior High School" seniorHighYear="2021-2023"
        college="Occidental Mindoro State College - Mamburao Campus" collegeYear="2023-Present"/>
         </p>
</div>

  )
}

export default App
