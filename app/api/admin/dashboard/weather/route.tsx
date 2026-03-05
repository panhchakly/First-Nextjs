export async function GET() {
  try {
    const weather = {
      condition: 'Sunny',
      temperature: 72,
      humidity: 60
    }
    return Response.json(weather)
  } catch (error) {
    return Response.json({ error: 'Failed to fetch weather' }, { status: 500 })
  }
}