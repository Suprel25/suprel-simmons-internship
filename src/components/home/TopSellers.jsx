import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Skeleton from "../UI/Skeleton";

const TopSellers = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  async function fetchData() {
    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers",
      );
      console.log(response.data);
      setSellers(response.data);
    } catch (error) {
      console.log(error);
      setError("Unable to load top sellers");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section id="section-popular" className="pb-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="col-md-12">
            {error ? (
              <p>{error}</p>
            ) : !loading && sellers.length === 0 ? (
              "No sellers available"
            ) : (
              <ol className="author_list">
                {loading
                  ? Array(12)
                      .fill(0)
                      .map((_, index) => (
                        <li key={index}>
                          <div className="author_list_pp">
                            <Skeleton
                              width={50}
                              height={50}
                              borderRadius="50%"
                            />
                          </div>
                          <div className="author_list_info">
                            <Skeleton width={70} height={20} borderRadius={4} />
                            <span>
                              <Skeleton
                                width={40}
                                height={14}
                                borderRadius={4}
                              />
                            </span>
                          </div>
                        </li>
                      ))
                  : sellers.map((seller) => (
                      <li key={seller.authorId}>
                        <div className="author_list_pp">
                          <Link to={`/author/${seller.authorId}`}>
                            <img
                              className="lazy pp-author"
                              src={seller.authorImage}
                              alt=""
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${seller.authorId}`}>
                            {seller.authorName}
                          </Link>
                          <span>{seller.price} ETH</span>
                        </div>
                      </li>
                    ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
