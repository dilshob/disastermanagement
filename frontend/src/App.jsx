import { useState, useEffect } from 'react'

function App() {
  const [disasters, setDisasters] = useState([])
  const [newDisaster, setNewDisaster] = useState({
    name: '',
    type: 'earthquake',
    severity: 'medium',
    location: '',
    description: ''
  })

  const disasterTypes = ['earthquake', 'flood', 'hurricane', 'wildfire', 'tsunami', 'drought']
  const severityLevels = ['low', 'medium', 'high', 'critical']

  useEffect(() => {
    fetchDisasters()
  }, [])

  const fetchDisasters = async () => {
    try {
      const response = await fetch('/api/disasters')
      if (response.ok) {
        const data = await response.json()
        setDisasters(data)
      }
    } catch (error) {
      console.error('Error fetching disasters:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/disasters', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newDisaster),
      })
      if (response.ok) {
        setNewDisaster({
          name: '',
          type: 'earthquake',
          severity: 'medium',
          location: '',
          description: ''
        })
        fetchDisasters()
      }
    } catch (error) {
      console.error('Error creating disaster:', error)
    }
  }

  const handleChange = (e) => {
    setNewDisaster({
      ...newDisaster,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>🚨 Disaster Management System</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '30px' }}>
        {/* Create Disaster Form */}
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h2>Report New Disaster</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={newDisaster.name}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              />
            </div>
            
            <div>
              <label>Type:</label>
              <select
                name="type"
                value={newDisaster.type}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              >
                {disasterTypes.map(type => (
                  <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label>Severity:</label>
              <select
                name="severity"
                value={newDisaster.severity}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              >
                {severityLevels.map(level => (
                  <option key={level} value={level}>{level.charAt(0).toUpperCase() + level.slice(1)}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label>Location:</label>
              <input
                type="text"
                name="location"
                value={newDisaster.location}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              />
            </div>
            
            <div>
              <label>Description:</label>
              <textarea
                name="description"
                value={newDisaster.description}
                onChange={handleChange}
                rows="4"
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              />
            </div>
            
            <button 
              type="submit"
              style={{ 
                padding: '12px', 
                backgroundColor: '#dc3545', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              Report Disaster
            </button>
          </form>
        </div>

        {/* Disaster List */}
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h2>Active Disasters ({disasters.length})</h2>
          {disasters.length === 0 ? (
            <p>No active disasters reported.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '500px', overflowY: 'auto' }}>
              {disasters.map(disaster => (
                <div 
                  key={disaster.id} 
                  style={{ 
                    border: '1px solid #ddd', 
                    padding: '15px', 
                    borderRadius: '6px',
                    backgroundColor: getSeverityColor(disaster.severity)
                  }}
                >
                  <h3 style={{ margin: '0 0 10px 0' }}>{disaster.name}</h3>
                  <p><strong>Type:</strong> {disaster.type}</p>
                  <p><strong>Severity:</strong> {disaster.severity}</p>
                  <p><strong>Location:</strong> {disaster.location}</p>
                  <p><strong>Description:</strong> {disaster.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function getSeverityColor(severity) {
  const colors = {
    low: '#f8f9fa',
    medium: '#fff3cd',
    high: '#ffeeba',
    critical: '#f8d7da'
  }
  return colors[severity] || '#f8f9fa'
}

export default App
