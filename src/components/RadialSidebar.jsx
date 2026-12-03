
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Menu, X, House, User, Code2,
  FolderKanban, Award, Mail
} from 'lucide-react'

const items = [
  { label: 'Home', icon: House, href: '#home' },
  { label: 'About', icon: User, href: '#about' },
  { label: 'Skills', icon: Code2, href: '#skills' },
  { label: 'Projects', icon: FolderKanban, href: '#projects' },
  { label: 'Certificates', icon: Award, href: '#certificates' },
  { label: 'Contact', icon: Mail, href: '#contact' },
]

const positions = [
  { x: -75, y: -85 },
  { x: -145, y: -55 },
  { x: -155, y: 20 },
  { x: -110, y: 95 },
  { x: -35, y: 125 },
  { x: 35, y: 95 },
]

export default function RadialSidebar() {
  const [open, setOpen] = useState(false)

  return (
    <div className="radial-sidebar-root">
      <AnimatePresence>
        {open && items.map((item, index) => {
          const Icon = item.icon
          const pos = positions[index]

          return (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: pos.x,
                y: pos.y,
              }}
              exit={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 18,
                delay: index * 0.035,
              }}
              onClick={() => setOpen(false)}
              className="radial-menu-item"
              title={item.label}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </motion.a>
          )
        })}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="radial-menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X size={25} /> : <Menu size={25} />}
      </motion.button>
    </div>
  )
}
