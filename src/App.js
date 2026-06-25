import { Box } from "@mui/material";
import "./App.css";
import Card from "./components/Card";
import { useEffect, useState } from "react";
import CardSkeleton from "./components/Skelton";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cardLoader, setCardLoader] = useState(false);
  const [skip, setSkip] = useState(0);

  useEffect(() => {
    fetch(`https://dummyjson.com/users?limit=10&skip=${skip}`)
      .then((res) => res.json())
      .then((resData) => {
        setData((prev) => [...prev, ...resData.users]);
        setLoading(false);
        setCardLoader(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        setCardLoader(false);
      });
  }, [skip]);

  const scrollHandler = (e) => {
    const { scrollLeft, clientWidth, scrollWidth } = e.target;

    if (scrollLeft + clientWidth >= scrollWidth - 10 && !cardLoader) {
      setCardLoader(true);
      setSkip((prev) => prev + 10);
    }
  };

  if (loading && data.length === 0) {
    return <h2>Loading...</h2>;
  }

  return (
    <Box sx={{ padding: "20px" }}>
      <Box
        onScroll={scrollHandler}
        sx={{
          display: "flex",
          overflowX: "auto",
          overflowY: "hidden",
          width: "100%",
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "10px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: "20px",
            width: "max-content",
          }}
        >
          {data.map((user) => (
            <Card
              key={user.id}
              firstName={user.firstName}
              lastName={user.lastName}
              age={user.age}
              email={user.email}
              image={user.image}
            />
          ))}

          {cardLoader && <CardSkeleton />}
        </Box>
      </Box>
    </Box>
  );
}

export default App;
