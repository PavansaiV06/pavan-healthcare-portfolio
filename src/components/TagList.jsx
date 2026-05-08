const TagList = ({ items = [], variant = 'cyan' }) => {
  const styles = variant === 'beige'
    ? 'border-beige/20 bg-beige/10 text-beige'
    : 'border-cyan-300/20 bg-cyan-300/10 text-cyan-100'

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className={`rounded-full border px-3 py-1 text-xs font-medium ${styles}`}>
          {item}
        </span>
      ))}
    </div>
  )
}

export default TagList
