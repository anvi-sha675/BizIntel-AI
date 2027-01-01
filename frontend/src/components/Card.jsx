export default function Card({ title, description, image, action }) {
  return (
    <article className="box">
      {image && <img src={image} alt="" className="mb-3 w-full rounded" />}
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-gray-600">{description}</p>
      {action && <div className="mt-3">{action}</div>}
    </article>
  )
}
