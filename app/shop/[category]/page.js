export default async function Category({ params }) {
  const { category } = await params
  return (
    <div>
      <h1>Category: {category}</h1>
    </div>
  )
}