import React from "react";

const page = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const data = await res.json();
  return (
    <div>
      <p>product details: {data.name}</p>
    </div>
  );
};

export default page;
