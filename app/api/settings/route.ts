import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        dailyNewCardLimit: true,
        darkMode: true,
        keyboardShortcuts: true,
        emailReminder: true,
        reminderTime: true,
      },
    })

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json({ error: 'Đã xảy ra lỗi' }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: body.name !== undefined ? body.name : undefined,
        dailyNewCardLimit: body.dailyNewCardLimit !== undefined ? parseInt(body.dailyNewCardLimit, 10) : undefined,
        darkMode: body.darkMode !== undefined ? Boolean(body.darkMode) : undefined,
        keyboardShortcuts: body.keyboardShortcuts !== undefined ? Boolean(body.keyboardShortcuts) : undefined,
        emailReminder: body.emailReminder !== undefined ? Boolean(body.emailReminder) : undefined,
        reminderTime: body.reminderTime !== undefined ? body.reminderTime : undefined,
      },
      select: {
        id: true,
        name: true,
        email: true,
        dailyNewCardLimit: true,
        darkMode: true,
        keyboardShortcuts: true,
        emailReminder: true,
        reminderTime: true,
      },
    })

    return NextResponse.json({ user: updatedUser })
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json({ error: 'Đã xảy ra lỗi khi cập nhật' }, { status: 500 })
  }
}
