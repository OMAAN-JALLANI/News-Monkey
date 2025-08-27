import React, { useState, useEffect } from "react";
import Newslist from "./Newslist.js";
import Spinner from "./Spinner.js";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const updateData = async () => {
    props.setprogress(30);
    //https://newsapi.org/v2/everything?domains=wsj.com&apiKey=6162800744ce487abfcc798a2f370b37
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=6ddc76ba514b4e729c775976a5adf606&page=${page}&pagesize=6`;
    setLoading(true);
    let data = await fetch(url);
    let readable_Data = await data.json();
    setArticles(readable_Data.articles);
    console.log(articles)
    setLoading(false);
    setTotalResults(readable_Data.totalResults);
  };

  useEffect(() => {
    updateData();
  }, []);

  const fetchMoreData = async () => {
    props.setprogress(60);
    setPage(page + 1);
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=6ddc76ba514b4e729c775976a5adf606&page=${page+1}&pagesize=6`;
    setLoading(true);
    let data = await fetch(url);
    let parsedData = await data.json();
    setArticles([...articles, ...parsedData.articles]);
    console.log(articles)
    setLoading(false);
    setTotalResults(parsedData.totalResults);
    props.setprogress(100);
  };

  return (
    <div className="container my-3"  >
      <h2 style={{ marginTop: '100px' ,display: 'flex', justifyContent: "center" , alignItems: "center"}}> News Monkey-Top headslines on : <b style={{ color : "rgb(0, 0, 0)" }}>{props.category.toUpperCase()}</b></h2>
      {loading && <Spinner />}
      <div className="row my-3">
        {articles.map((news) => {
          return (
            <div className="col-md-4" key={news.url}>
              <Newslist
                title={news.title}
                description={news.description}
                imageUrl={news.urlToImage}
                newsUrl={news.url}
                author={news.author}
                date={news.publishedAt}
                source={news.source.name}
              />
            </div>
          );
        })}
      </div>
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length !== totalResults}
        loader={loading && <Spinner />}
      ></InfiniteScroll>
    </div>
  );
};

News.propTypes = {
  category: PropTypes.string,
};

News.defaultProps = {
  category: "genral",
};

export default News;
