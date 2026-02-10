
import { FaToolbox } from "react-icons/fa";
import { FaHouseChimney } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { FaStarOfLife } from "react-icons/fa6";
import { TiStarburst } from "react-icons/ti";
import { FaCalendarAlt } from "react-icons/fa";

import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

import hatImg from './assets/avatar_hat.jpg'

function App() {


  return(
    <div>
      <div className='main'>

        {/* sidebar  */}
        <div className='sideBar'>
          <div className='imgBox'>
            <img className='image' src={hatImg} alt="" />
            <h1 className='name'>Jane Doe</h1>
          </div>
          <div className='bottomContent'>
            <div className='iconBox'>
              <FaToolbox className='icons' />
              <p className='iconText'>Designer</p>
            </div>
            <div className='iconBox'>
              <FaHouseChimney className='icons' />
              <p className='iconText'>London, UK</p>
            </div>
            <div className='iconBox'>
              <MdEmail className='icons' />
              <p className='iconText'>ex@mail.com</p>
            </div>
            <div className='iconBox'>
              <FaPhone className='icons' />
              <p className='iconText'>1224435534</p>
            </div>
            <div className="divider"></div>

            <div className="iconBox">
              <FaStarOfLife className="lgIcon" />
              <h2 className="heading-1">Skills</h2>
            </div>

            <p className="iconText">Adobe Photoshop</p>
            <div className="statusBar">
              <div className="status status-1">90%</div>
            </div>

           
            <p className="iconText">Photography</p>
            <div className="statusBar">
              <div className="status status-2">80%</div>
            </div>
            
            <p className="iconText">Illustrator</p>
            <div className="statusBar">
              <div className="status status-3">75%</div>
            </div>
            
            <p className="iconText">Media</p>
            <div className="statusBar">
              <div className="status status-4">50%</div>
            </div>

            <div className="iconBox">
              <FaStarOfLife className="lgIcon" />
              <h2 className="heading-1">Languages</h2>
            </div>

           
            <p className="iconText">Spanish</p>
            <div className="statusBar-lg">
              <div className="status-lg status-lg-1"></div>
            </div>
            
            <p className="iconText">German</p>
            <div className="statusBar-lg">
              <div className="status-lg status-lg-2"></div>
            </div>
            
            <p className="iconText">English</p>
            <div className="statusBar-lg">
              <div className="status-lg status-lg-3"></div>
            </div>
          </div>
        </div>

        {/* main content  */}
        <div className='mainContent'>
          <div className="mainContent-1" >
            <div className="iconBox">
              <FaToolbox className='mainIcon' />
              <h1 className="mainHeading">Work Experience</h1>
            </div>

            <div className="detailsBox">
              <div className="detailsBox-2">
                <p className="para-2"><b>Web Developer / something.com</b></p>
                <div className="iconBox">
                  <FaCalendarAlt className='icons' />
                  <p className="para-green">Jan 2015 - <span className="span1">Current</span></p>
                </div>
                <p>Lorem ipsum dolor sit amet. Praesentium magnam consectetur vel in deserunt aspernatur est reprehenderit sunt hic. Nulla tempora soluta ea et odio, unde doloremque repellendus iure, iste.</p>
                <div className="divider"></div>
              </div>
              <div className="detailsBox-2">
                <p className="para-2"><b>Graphic Designer / designsomething.com</b></p>
                <div className="iconBox">
                  <FaCalendarAlt className='icons' />
                  <p className="para-green">Jun 2010 - Mar 2012</p>
                </div>
                <p>Lorem ipsum dolor sit amet. Praesentium magnam consectetur vel in deserunt aspernatur est reprehenderit sunt hic. Nulla tempora soluta ea et odio, unde doloremque repellendus iure, iste.</p>
                <div className="divider"></div>
              </div>
              <div className="detailsBox-2">
                <p className="para-2"><b>Front End Developer / w3schools.com</b></p>
                <div className="iconBox">
                  <FaCalendarAlt className='icons' />
                  <p className="para-green">Mar 2012 - Dec 2014</p>
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
              </div>
            </div>

          </div>
          <div className="mainContent-1" >
            <div className="iconBox">
              <TiStarburst className='mainIcon' />
              <h1 className="mainHeading">Education</h1>
            </div>

            <div className="detailsBox">
              <div className="detailsBox-2">
                <p className="para-2"><b>W3Schools.com</b></p>
                <div className="iconBox">
                  <FaCalendarAlt className='icons' />
                  <p className="para-green">JW3Schools.com</p>
                </div>
                <p>Web Development! All I need to know in one place.</p>
                <div className="divider"></div>
              </div>
              <div className="detailsBox-2">
                <p className="para-2"><b>London Business School</b></p>
                <div className="iconBox">
                  <FaCalendarAlt className='icons' />
                  <p className="para-green">2013 - 2015</p>
                </div>
                <p>Master Degree</p>
                <div className="divider"></div>
              </div>
              <div className="detailsBox-2">
                <p className="para-2"><b>School of Coding</b></p>
                <div className="iconBox">
                  <FaCalendarAlt className='icons' />
                  <p className="para-green">2010 - 2013</p>
                </div>
                <p>Bachelor Degree</p>
              </div>
            </div>

          </div>

        </div>
      </div>
      
      {/* footer  */}

      <div className="footer">
        <p>Find me on social media.</p>
        <div className="footerIcons">
          <FaFacebookF className="icon-footer" />
          <FaInstagram className="icon-footer" />
          <FaPinterestP className="icon-footer" />
          <FaTwitter className="icon-footer" />
          <FaFacebookF className="icon-footer" />
        </div>
        <p>Powered by w3.css</p>
      </div>


    </div>
  )
}

export default App