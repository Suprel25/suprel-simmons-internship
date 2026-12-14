import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Countdown from "../UI/Countdown";
import Carousel from "../UI/Carousel";
import Skeleton from "../UI/Skeleton";

const NewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchData() {
    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems"
      );

      setItems(response.data);
    } catch (error) {
      console.log(error);
      setError("Unable to load New Items. Please try again later");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {error ? (
            <p className="text-center">{error}</p>
          ) : !loading && items.length === 0 ? (
            <p className="text-center">No items available.</p>
          ) : (
            <Carousel showArrows={!loading}>
              {loading
                ? Array(4)
                    .fill(0)
                    .map((_, index) => (
                      <div className="nft__item" key={`skeleton-${index}`}>
                        <div className="author_list_pp">
                          <Skeleton
                            width={50}
                            height={50}
                            borderRadius="50%"
                          />
                        </div>

                        <div className="de_countdown">
                          <Skeleton
                            width={100}
                            height={20}
                            borderRadius={4}
                          />
                        </div>

                        <div className="nft__item_wrap">
                          <Skeleton
                            width="100%"
                            height={220}
                            borderRadius={10}
                          />
                        </div>

                        <div className="nft__item_info">
                          <h4>
                            <Skeleton
                              width="70%"
                              height={20}
                              borderRadius={4}
                            />
                          </h4>

                          <div className="nft__item_price">
                            <Skeleton
                              width="40%"
                              height={16}
                              borderRadius={4}
                            />
                          </div>

                          <div className="nft__item_like">
                            <Skeleton
                              width={40}
                              height={16}
                              borderRadius={4}
                            />
                          </div>
                        </div>
                      </div>
                    ))
                : items.map((item) => (
                    <div className="nft__item" key={item.id}>
                      <div className="author_list_pp">
                        <Link to={`/author/${item.authorId}`}>
                          <img
                            className="lazy"
                            src={item.authorImage}
                            alt="NFT author"
                          />
                          <i className="fa fa-check"></i>
                        </Link>
                      </div>

                      <Countdown expiryDate={item.expiryDate} />

                      <div className="nft__item_wrap">
                        <div className="nft__item_extra">
                          <div className="nft__item_buttons">
                            <button type="button">Buy Now</button>

                            <div className="nft__item_share">
                              <h4>Share</h4>

                              <a
                                href=""
                                target="_blank"
                                rel="noreferrer"
                              >
                                <i className="fa fa-facebook fa-lg"></i>
                              </a>

                              <a
                                href=""
                                target="_blank"
                                rel="noreferrer"
                              >
                                <i className="fa fa-twitter fa-lg"></i>
                              </a>

                              <a href="">
                                <i className="fa fa-envelope fa-lg"></i>
                              </a>
                            </div>
                          </div>
                        </div>

                        <Link to={`/item-details/${item.nftId}`}>
                          <img
                            src={item.nftImage}
                            className="lazy nft__item_preview"
                            alt={item.title}
                          />
                        </Link>
                      </div>

                      <div className="nft__item_info">
                        <Link to={`/item-details/${item.nftId}`}>
                          <h4>{item.title}</h4>
                        </Link>

                        <div className="nft__item_price">
                          {item.price} ETH
                        </div>

                        <div className="nft__item_like">
                          <i className="fa fa-heart"></i>
                          <span>{item.likes}</span>
                        </div>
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

export default NewItems;