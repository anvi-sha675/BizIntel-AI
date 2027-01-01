import { Link } from 'react-router-dom'

export default function Hero({ title, subtitle, ctaLabel, ctaTo, image }) {
  return (
    <section className="box py-12 text-center">
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mx-auto mt-3 max-w-xl text-gray-600">{subtitle}</p>
      <Link to={ctaTo} className="btn mt-6">{ctaLabel}</Link>
      {image && <img src={image} alt="" className="mx-auto mt-6 max-w-full" />}
    </section>
  )
}
