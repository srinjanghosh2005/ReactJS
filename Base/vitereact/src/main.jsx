import React from 'react';
import { createRoot } from 'react-dom/client';


import App from './App.jsx';


// function MyApp(){
//     return (
//         <div>
//             <h1>Custom App!</h1>
//         </div>
//     );
// }


// const reactElement =  {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit google'
// }


// convert into tree then execute
const anotherElement = (
    <a href="https://google.com" target='_blank'>Visit Google.</a>
)


const anotherUser = "Chai aur React"

// will work[written according to the render method of react], injected by babel(transpiler)
const reactElement = React.createElement(
    'a',
    {href: 'https://google.com', target: '_blank'},
    'Click me to visit google ',
    anotherUser
)

createRoot(document.getElementById('root')).render(
  
    // <App />
    // <MyApp />

    // will not work bcs the render(custom) method is wriiten diffently in react
    reactElement

    // anotherElement
  
);
