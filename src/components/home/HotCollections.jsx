import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Skeleton from "../UI/Skeleton";
import Carousel from "../UI/Carousel";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchData() {
    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections"
      );
      setCollections(response.data);
    } catch (error) {
      console.log(error);
      setError("Unable to load Hot Collections. Please try again later");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2 data-aos="fade-up">Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {error ? (
            <p>{error}</p>
          ) : (
            <Carousel showArrows={!loading && collections.length > 0}>
              {loading
                ? Array(4)
                    .fill(0)
                    .map((_, index) => (
                      <div className="nft_coll" key={index}>
                        <div className="nft_wrap">
                          <Skeleton
                            width="100%"
                            height={200}
                            borderRadius={10}
                          />
                        </div>

                        <div className="nft_coll_pp">
                          <Skeleton
                            height={50}
                            width={50}
                            borderRadius="50%"
                          />
                        </div>

                        <div className="nft_coll_info">
                          <Skeleton
                            width="70%"
                            height={18}
                            borderRadius={4}
                          />

                          <Skeleton
                            width="40%"
                            height={12}
                            borderRadius={4}
                          />
                        </div>
                      </div>
                    ))
                : collections.map((collection, index) => (
                    <div
                      className="nft_coll"
                      key={collection.id ?? index}
                    >
                      <div className="nft_wrap">
                        <Link to={`/item-details/${collection.nftId}`}>
                          <img
                            src={collection.nftImage}
                            className="lazy img-fluid"
                            alt=""
                          />
                        </Link>
                      </div>

                      <div className="nft_coll_pp">
                        <Link to={`/author/${collection.authorId}`}>
                          <img
                            className="lazy pp-coll"
                            src={collection.authorImage}
                            alt=""
                          />
                        </Link>

                        <i className="fa fa-check"></i>
                      </div>

                      <div className="nft_coll_info">
                        <Link to="/explore">
                          <h4>{collection.title}</h4>
                        </Link>

                        <span>ERC-{collection.code}</span>
                      </div>
                    </div>
                  ))}
            </Carousel>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;