import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePortfolio } from '../hooks/usePortfolio'
import { useAuth } from '../hooks/useAuth'

export default function AdminPortfolio() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { items, addItem, updateItem, deleteItem } = usePortfolio()
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    image: '',
    title: '',
    slogan: '',
    link: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.image || !formData.title || !formData.slogan || !formData.link) {
      alert('Please fill in all fields')
      return
    }

    if (editingId) {
      updateItem(editingId, formData)
      setEditingId(null)
    } else {
      addItem(formData)
    }

    setFormData({
      image: '',
      title: '',
      slogan: '',
      link: ''
    })
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setFormData({
      image: item.image,
      title: item.title,
      slogan: item.slogan,
      link: item.link
    })
  }

  const handleCancel = () => {
    setEditingId(null)
    setFormData({
      image: '',
      title: '',
      slogan: '',
      link: ''
    })
  }

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this item?')) {
      deleteItem(id)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div style={styles.container}>
      <div style={styles.adminHeader}>
        <h1>Portfolio Management</h1>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>

      {/* Add Form */}
      <div style={styles.addForm}>
        <h2>{editingId ? 'Edit Portfolio Item' : 'Add New Portfolio Item'}</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label htmlFor="image">Image URL</label>
            <input
              type="url"
              id="image"
              name="image"
              placeholder="https://example.com/image.jpg"
              value={formData.image}
              onChange={handleInputChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Project Title"
              value={formData.title}
              onChange={handleInputChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="slogan">Slogan/Description</label>
            <textarea
              id="slogan"
              name="slogan"
              placeholder="Brief description of the project"
              value={formData.slogan}
              onChange={handleInputChange}
              required
              style={{ ...styles.input, minHeight: '80px', resize: 'vertical' }}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="link">Link</label>
            <input
              type="url"
              id="link"
              name="link"
              placeholder="https://example.com"
              value={formData.link}
              onChange={handleInputChange}
              required
              style={styles.input}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={styles.submitBtn}>
              {editingId ? 'Update Item' : 'Add Portfolio Item'}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancel} style={styles.cancelBtn}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Portfolio List */}
      <div style={styles.portfolioList}>
        <h2>Current Portfolio Items ({items.length})</h2>
        {items.length === 0 ? (
          <p style={{ color: '#a8a8a8' }}>No portfolio items yet. Add one above!</p>
        ) : (
          items.map(item => (
            <div key={item.id} style={styles.portfolioCard}>
              <img src={item.image} alt={item.title} style={styles.cardImage} />
              <div style={styles.portfolioInfo}>
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.cardSlogan}><strong>Slogan:</strong> {item.slogan}</p>
                <p style={styles.cardLink}>
                  <strong>Link:</strong> <a href={item.link} target="_blank" rel="noopener noreferrer">{item.link}</a>
                </p>

                <div style={styles.cardActions}>
                  <button 
                    onClick={() => handleEdit(item)}
                    style={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '80px auto 40px',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    color: '#fff'
  },
  adminHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #dc143c'
  },
  logoutBtn: {
    background: '#2d2d2d',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  addForm: {
    background: '#1f1f1f',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '30px'
  },
  formGroup: {
    marginBottom: '15px'
  },
  input: {
    width: '100%',
    padding: '10px',
    background: '#121212',
    border: '1px solid #2d2d2d',
    borderRadius: '4px',
    color: 'white',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    marginTop: '5px'
  },
  submitBtn: {
    background: '#dc143c',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  cancelBtn: {
    background: '#2d2d2d',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  portfolioList: {
    marginTop: '30px'
  },
  portfolioCard: {
    background: '#1f1f1f',
    padding: '15px',
    borderRadius: '8px',
    display: 'grid',
    gridTemplateColumns: '150px 1fr',
    gap: '20px',
    alignItems: 'start',
    marginBottom: '20px'
  },
  cardImage: {
    width: '150px',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  portfolioInfo: {
    display: 'flex',
    flexDirection: 'column'
  },
  cardTitle: {
    margin: '0 0 5px 0',
    color: '#dc143c'
  },
  cardSlogan: {
    margin: '5px 0',
    fontSize: '0.9rem',
    color: '#a8a8a8'
  },
  cardLink: {
    margin: '5px 0',
    fontSize: '0.9rem',
    color: '#a8a8a8'
  },
  cardActions: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px'
  },
  editBtn: {
    padding: '8px 15px',
    background: '#2d2d2d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  },
  deleteBtn: {
    padding: '8px 15px',
    background: '#dc143c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  }
}
