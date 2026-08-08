import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    // Bu yerda OpenAI API chaqiruv bo'lishi kerak
    // const openaiKey = process.env.OPENAI_API_KEY
    
    // Hozircha mock response
    const response = {
      role: 'assistant',
      content: `Sizning "${message}" savolingiz uchun: Dorilar haqida aniq ma'lumot olish uchun doktoringiz yoki farmatsevt bilan maslahatlashing. Men umumiy maslahatlar bera olaman, lekin tibbiy ko'rsatma emas.`
    }

    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { error: 'Server xatosi' },
      { status: 500 }
    )
  }
}
