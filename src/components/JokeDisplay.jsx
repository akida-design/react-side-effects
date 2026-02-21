

const JokeDisplay = ({ joke, loading }) => {
  return (
    <div className="joke-container">
      {loading ? <p>Loading...</p> : <p>{joke || "No joke to show"}</p>}
    </div>
  )
}

export default JokeDisplay
