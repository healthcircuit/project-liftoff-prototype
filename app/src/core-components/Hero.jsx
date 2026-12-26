export function Hero({ icon: Icon, over, value, under, badge, className = '' }) {
  return (
    <div className={`hero ${className}`}>
      {Icon && <Icon />}
      {over && <p>{over}</p>}
      <strong>
        {value}
        {badge}
      </strong>
      {under && <p>{under}</p>}
    </div>
  )
}
