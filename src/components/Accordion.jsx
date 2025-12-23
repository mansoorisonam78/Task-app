import React, { useState } from 'react';


function Accordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const items = [
    { title: 'Section 1', content: 'This is the content of section 1.' },
    { title: 'Section 2', content: 'This is the content of section 2.' },
    { title: 'Section 3', content: 'This is the content of section 3.' },
  ];

  return (
    <div className="accordion-container">
      {items.map((item, index) => (
        <div
          key={index}
          className={`accordion ${openIndex === index ? 'open' : ''}`}
        >
          <div
            className="accordion-header"
            onClick={() => toggleAccordion(index)}
          >
            <h3>{item.title}</h3>
            <span>{openIndex === index ? '-' : '+'}</span>
          </div>
          <div className="accordion-content">
            <p>{item.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Accordion;