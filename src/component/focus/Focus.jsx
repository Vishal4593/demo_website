import './focus.css'

const Focus = () => {
  const focuses = [
    'Brand Identity',
    'Poster Design',
    'Social Media Design',
    'Creative Design'
  ]

  return (
    <div className="focus-grid">
      {focuses.map((focus) => (
        <div className="focus-card" key={focus}>
          {focus}
        </div>
      ))}
    </div>
  )
}

export default Focus
