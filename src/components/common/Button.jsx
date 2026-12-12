import React from 'react';

const Button = ({
  children,
  variant = 'primary', // 'primary', 'navy', 'accent', 'secondary', 'outline', 'outline-navy', 'danger', 'success'
  size = 'md', // 'sm', 'md', 'lg'
  block = false,
  icon = null,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  ...rest
}) => {
  const variantClass = `btn-${variant}`;
  const sizeClass = size !== 'md' ? `btn-${size}` : '';
  const blockClass = block ? 'btn-block' : '';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn ${variantClass} ${sizeClass} ${blockClass} ${className}`}
      {...rest}
    >
      {icon && <span className="btn-icon">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
