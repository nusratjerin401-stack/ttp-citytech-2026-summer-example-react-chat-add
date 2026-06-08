import {useState} from 'react';



const Message = ({text}) => {
    return <>
    {text}
    </>;
}



const App = () => {

    //
    // business logic

//     const messages = [

//         "Mitu",
//         "Nazia",
//         "Tanzina",
//         "Jubaida",
//         "Nusrat",
//         "Jerin",
//         "Noushin"
// ];


const [messages, setMessage] = useState([]);
    return <>

    ,<h1>
        Baler matha
    </h1>

    {
        messages.map(
        (text) => <Message text={text} />          
    )
    }
    <input type ="text"/>
    <button>
        send
    </button>
   
    </>;
}

export default App;

