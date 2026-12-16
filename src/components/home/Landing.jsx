import React from "react";
import NFT from "../../images/nft.png";
import backgroundImage from "../../images/bg-shape-1.jpg";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <section
      id="section-hero"
      aria-label="section"
      className="no-top no-bottom vh-100"
      data-bgimage="url(images/bg-shape-1.jpg) bottom"
      style={{ background: `url(${backgroundImage}) bottom / cover` }}
    >
      <div className="v-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="spacer-single"></div>

              <h6>
                <span
                  className="text-uppercase id-color-2"
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay="100"
                  data-aos-easing="ease-out-cubic"
                  data-aos-once="true"
                >
                  Ultraverse Market
                </span>
              </h6>

              <div className="spacer-10"></div>

              <h1
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="250"
                data-aos-easing="ease-out-cubic"
                data-aos-once="true"
              >
                Create, sell or collect digital items.
              </h1>

              <p
                className="lead"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="400"
                data-aos-easing="ease-out-cubic"
                data-aos-once="true"
              >
                Unit of data stored on a digital ledger, called a blockchain,
                that certifies a digital asset to be unique and therefore not
                interchangeable
              </p>

              <div className="spacer-10"></div>

              <Link
                className="btn-main lead"
                to="/explore"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="550"
                data-aos-easing="ease-out-cubic"
                data-aos-once="true"
              >
                Explore
              </Link>

              <div className="mb-sm-30"></div>
            </div>

            <div className="col-md-6 xs-hide">
              <img
                src={NFT}
                className="lazy img-fluid"
                data-aos="zoom-in-left"
                data-aos-duration="1400"
                data-aos-delay="200"
                data-aos-easing="ease-out-cubic"
                data-aos-once="true"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Landing;