

function Fruits(props) {
    // fruits.sort((a, b) => a.name.localeCompare(b.name)) 
    // fruits.sort((a, b) => b.name.localeCompare(a.name)) 
    // fruits.sort((a, b) => a.calories - b.calories)
    props.x.sort((a, b) => b.calories - a.calories)
    // const newarr=fruits.filter((f)=>f.calories<50)
    // const newarr=fruits.filter((f)=>f.name.startsWith('a'))
    const newarr = props.x.filter((f) => f.name.includes('e'))
    const newf = newarr.map((f) => <li key={f.id}>{f.name} , calories: {f.calories}</li>)
    return (
        <ul>
            {newf}
        </ul>
    )
}

export default Fruits
