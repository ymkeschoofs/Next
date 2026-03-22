"use client"
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gray-50 text-center py-4 text-sm text-gray-600 border">
      <div className="mb-2">
        &copy; {currentYear} Ymke Schoofs
      </div>
      <div className="flex justify-center space-x-4">
        <Link href="/terms-of-agreement" className="underline hover:text-gray-800">
          Github
        </Link>
        <Link href="/copyright-regulations" className="underline hover:text-gray-800">
          PDF
        </Link>
      </div>
    </footer>
  )
}
