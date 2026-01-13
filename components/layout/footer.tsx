import Link from 'next/link'
import { Zap, Twitter, Linkedin, Github, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="py-12 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-blue-500" />
              <span className="text-lg font-bold">LeadScout</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              AI-powered freelance lead discovery platform helping you win more projects.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#features" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Features</Link></li>
              <li><Link href="#pricing" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Pricing</Link></li>
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Integrations</Link></li>
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">API</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">About</Link></li>
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Blog</Link></li>
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Careers</Link></li>
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Privacy Policy</Link></li>
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Terms of Service</Link></li>
              <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-500">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>&copy; 2025 LeadScout. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
