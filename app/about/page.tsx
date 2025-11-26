// app/about/page.tsx  (หรือไฟล์ที่คุณตั้งชื่อไว้)

import { resolve } from "path";
import React from "react";

const url = "https://jsonplaceholder.typicode.com/todos";

const fetchtodos = async () => {
  await new Promise((resolve)=> setInterval(resolve,1000));



  const res = await fetch(url);
  const data = await res.json();
  return data;
}

const AboutPage = async () => {
  const data = await fetchtodos();

  return (
    <div>
      <h1>AboutPage</h1>

      <ul>
        {data.map((item,index) => (
          <li key={index}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
