import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div >
      <>
       
        {/* end header section */}

        {/* about section */}
        <section className="about_section layout_padding">
          <div className="container  ">
            <div className="row">
              <div className="col-md-6 ">
                <div className="img-box">
                  <img src="images/about-img.png" alt="" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="detail-box">
                  <div className="heading_container">
                    <h2>We Are Feane</h2>
                  </div>
                  <p>
                    There are many variations of passages of Lorem Ipsum available,
                    but the majority have suffered alteration in some form, by
                    injected humour, or randomised words which don't look even
                    slightly believable. If you are going to use a passage of Lorem
                    Ipsum, you need to be sure there isn't anything embarrassing
                    hidden in the middle of text. All
                  </p>
                  <a href="">Read More</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* end about section */}
        {/* footer section */}
        <footer className="footer_section">
          <div className="container">
            <div className="row">
              <div className="col-md-4 footer-col">
                <div className="footer_contact">
                  <h4>Contact Us</h4>
                  <div className="contact_link_box">
                    <a href="">
                      <i className="fa fa-map-marker" aria-hidden="true" />
                      <span>Location</span>
                    </a>
                    <a href="">
                      <i className="fa fa-phone" aria-hidden="true" />
                      <span>Call +01 1234567890</span>
                    </a>
                    <a href="">
                      <i className="fa fa-envelope" aria-hidden="true" />
                      <span>demo@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-4 footer-col">
                <div className="footer_detail">
                  <a href="" className="footer-logo">
                    Feane
                  </a>
                  <p>
                    Necessary, making this the first true generator on the Internet.
                    It uses a dictionary of over 200 Latin words, combined with
                  </p>
                  <div className="footer_social">
                    <a href="">
                      <i className="fa fa-facebook" aria-hidden="true" />
                    </a>
                    <a href="">
                      <i className="fa fa-twitter" aria-hidden="true" />
                    </a>
                    <a href="">
                      <i className="fa fa-linkedin" aria-hidden="true" />
                    </a>
                    <a href="">
                      <i className="fa fa-instagram" aria-hidden="true" />
                    </a>
                    <a href="">
                      <i className="fa fa-pinterest" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-4 footer-col">
                <h4>Opening Hours</h4>
                <p>Everyday</p>
                <p>10.00 Am -10.00 Pm</p>
              </div>
            </div>
            <div className="footer-info">
              <p>
                © <span id="displayYear" /> All Rights Reserved By
                <a href="https://html.design/">Free Html Templates</a>
                <br />
                <br />
                © <span id="displayYear" /> Distributed By
                <a href="https://themewagon.com/" target="_blank">
                  ThemeWagon
                </a>
              </p>
            </div>
          </div>
        </footer>

      </>

    </div>
  )
}

export default About
