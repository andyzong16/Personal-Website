import LinkedIn from './Linkedin.svg';
import GitHub from './Github.svg';
import ProfilePic from './ProfilePic.jpeg';
import Vestwoods from './Company_Logos/Vestwoods.jpeg';
import Tesla from './Company_Logos/Tesla.png';
import Foreseeson from './Company_Logos/Foreseeson.png';
import YiJiaHe from './Company_Logos/Yijiahe.jpeg';
import './App.css';

function App() {
  return (
    <div className="App-content-container">
      <title>Andy Zong</title>
      <div className="App-Title">
        <h1>Andy Zong</h1>
      </div>
      <hr size="1" width="100%" color="lightgray" />
      <br />
      <div className="App-Profile-Intro-Row">
        <img src={ProfilePic} className="App-ProfilePic" alt="ProfilePic"/>
        <div className="App-Intro-text">
          <p>
          I am a MSCS student at Georgia Tech specializing in Computational Perception and Robotics. My interests lie at the intersection of robot imitation learning, reinforcement learning, and computer vision.
          Before getting into the computer science aspects of robotics I was a mechanical engineer with a BASc in Materials Engineering from the University of British Columbia. My most notable robotics project is a soccer-playing robot for the Robocup competition.
          </p>
          <a
            href="https://www.linkedin.com/in/ning-an-zong-320370177/"
            target="_blank"
            rel="noopener noreferrer"
          >
          <img src={LinkedIn} className="App-Socials" alt="LinkedIn"/>
          </a>
          <a
          href="https://github.com/andyzong16"
          target="_blank"
          rel="noopener noreferrer"
          >
          <img src={GitHub} className="App-Socials" alt="Github"/>
          </a>
        </div>
      </div>
      <div className="Research">
        <h3><u>Research</u></h3>
        <p>My upcoming paper is focused on using LLMs to reduce the search complexity of the A* search algorithm. I will post the paper below once it is in submission. Stay tuned!</p>
      </div> 
      <div className="Publications">
        <h3><u>Publications</u></h3>
        <p>*Coming soon</p>
      </div>
      <h3><u>Work Experience</u></h3>
      <br />
      <div className="Work-Experience">
        <div className="Internship">
          <img src={Vestwoods} className="App-Company-Logo" alt="Vestwoods" />
          <h4>Vestwoods Technologies Inc</h4>
          <p>Electrical Test Engineering Intern</p>
          <p>November 2023 - January 2024</p>
        </div>
        <div className="Internship">
          <img src={Tesla} className="App-Company-Logo" alt="Tesla" />
          <h4>Tesla Inc</h4>
          <p>Cell Abuse Test Engineering Intern</p>
          <p>October 2021 - January 2022</p>
        </div>
        <div className="Internship">
          <img src={Foreseeson} className="App-Company-Logo" alt="Foreseeson" />
          <h4>Foreseeson Technology Inc</h4>
          <p>Mechanical Engineering Intern</p>
          <p>June 2020 - September 2020</p>
        </div>
        <div className="Internship">
          <img src={YiJiaHe} className="App-Company-Logo" alt="YiJiaHe" />
          <h4>YiJiaHe Technology Co., Ltd</h4>
          <p>Mechanical Design Engineering Intern</p>
          <p>May 2019 - August 2019</p>
        </div>
      </div>
      <br />
      <div className="Credits">
        <p>© Andy Zong 2025</p>
      </div>
    </div>
  );
}

export default App;
