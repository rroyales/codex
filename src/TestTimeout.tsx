import { useEffect, useState } from "react";

const TestTimeout = () => {
  const [message, setMessage] = useState("message...");
  useEffect(() => {
    const timer = setTimeout(() => {
      setMessage("run after 2 seconds");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <h1>{message}</h1>
      {message}
    </>
  );
};

export default TestTimeout;
