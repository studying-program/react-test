function Button(props){
  const {type} = props ;
  const handleClick = () => {
    alert('clickされました。')
}

  return (
    <button type={type} onClick = {handleClick} >
      clicked
    </button>
  )
} 

export default Button;
