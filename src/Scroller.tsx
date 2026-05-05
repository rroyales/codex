import BoxImage from "./BoxImage.tsx";

const arrUsers = [
  { name: "Ronald", age: 50, email: "rroyales@gmail.com" },
  { name: "Ria", age: 15, email: "ria@yahoo.com" },
];

const Scroller = () => {
  const oUser = { name: "Ronald", Age: 50, email: "rroyales@gmail.com" };

  return (
    <>
      <div>
        <p>is this working</p>
      </div>
      <h1> Images that will scroll </h1>
      <BoxImage name="Ronald Royales" user={oUser} users={arrUsers} />

      <h2>test format</h2>
      <p>more test</p>
      <p>yahooooo</p>
      <p>more</p>
    </>
  );
};

export default Scroller;
