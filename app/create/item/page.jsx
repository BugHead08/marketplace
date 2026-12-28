import Form from './form'
export default async function Page({ searchParams }) {
  const { category = '' } = await searchParams
  return <Form initialCategory={category} />
}
