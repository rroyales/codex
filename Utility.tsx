import { useEffect, useState } from "react";

export const MySetTimeout = () => {
  const [banner, setBanner] = useState("BANNER ANIMATING...");

  useEffect(() => {
    const timer = setTimeout(() => {
      setBanner("running...");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <h1>settimeout</h1> {banner}
    </>
  );
};
