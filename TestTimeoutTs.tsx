import { useEffect, useState } from "react";

type TestTimeoutProps = {
  value: string; // adjust this type if `value` can be something else
};

const TestTimeoutTs: React.FC<TestTimeoutProps> = ({ value }) => {
  const [message, setMessage] = useState<string>("message...");

  useEffect(() => {
    const timer: ReturnType<typeof setTimeout> = setTimeout(() => {
      setMessage("run after 2 seconds");
      console.log(value);
    }, 2000);

    return () => clearTimeout(timer);
  }, [value]);

  return (
    <>
      <h1>{message}</h1>
      {message}
    </>
  );
};

export default TestTimeoutTs;
