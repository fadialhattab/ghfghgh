
function Reg(props) {

    // if(props.isLogged){
    // return   <p>welcome {props.name}</p>
    // }
    // else{
    //    return   <p>please login</p>
    // }
    return  props.isLogged?
     <p>welcome {props.name}</p>:
     <p>please login</p>
     
}

export default Reg
