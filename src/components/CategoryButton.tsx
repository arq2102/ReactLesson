type CategoryButtonProps = {
  label: string
  isActive: boolean
  onClick: () => void
}

export default function CategoryButton({ label, isActive, onClick }: CategoryButtonProps) {
  return (
    <button type="button" className="category-button" aria-pressed={isActive} onClick={onClick}>
      {label}
    </button>
  )
}
