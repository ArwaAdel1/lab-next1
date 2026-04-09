export default async function User({ params }) {
  const { id } = await params
  return (
    <div>
      <h1>User ID: {id}</h1>
    </div>
  )
}