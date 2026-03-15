function Card(props) {
  return (
    <div className="card">
      <h2>{props.title}</h2>

      {/* props.children */}
      <div>
        {props.children}
      </div>
    </div>
  )
}

export default Card