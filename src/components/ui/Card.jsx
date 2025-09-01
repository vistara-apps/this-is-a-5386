import React from 'react'

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card transition-all duration-200'
  
  const variants = {
    default: 'p-4 lg:p-6',
    highlighted: 'p-4 lg:p-6 ring-2 ring-primary-500 ring-opacity-20 bg-primary-50',
    compact: 'p-3 lg:p-4'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card