import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'

function MotionDemo() {
  const [isVisible, setIsVisible] = useState(false)
  const [count, setCount] = useState(0)
  
  // Motion values for drag functionality
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  // Transform motion values for smooth animations
  const rotateX = useTransform(y, [-100, 100], [45, -45])
  const rotateY = useTransform(x, [-100, 100], [-45, 45])
  
  // Spring animations
  const springX = useSpring(x, { stiffness: 300, damping: 30 })
  const springY = useSpring(y, { stiffness: 300, damping: 30 })

  return (
    <motion.div 
      className="bg-purple-50 p-6 rounded-lg"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2 
        className="text-xl font-semibold text-purple-900 mb-4 text-center"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        Framer Motion Demo
      </motion.h2>
      
      <p className="text-purple-700 mb-6 text-center">
        Interactive examples of Framer Motion animations
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Draggable Card */}
        <motion.div
          className="bg-white p-4 rounded-lg shadow-lg cursor-grab active:cursor-grabbing"
          drag
          dragConstraints={{ left: -100, right: 100, top: -50, bottom: 50 }}
          dragElastic={0.1}
          style={{ x: springX, y: springY }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <h3 className="font-medium text-gray-800 mb-2">Draggable Card</h3>
          <p className="text-sm text-gray-600">Drag me around!</p>
        </motion.div>

        {/* 3D Card with Mouse Tracking */}
        <motion.div
          className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-lg shadow-lg text-white"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d"
          }}
          whileHover={{ scale: 1.05 }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const centerX = rect.left + rect.width / 2
            const centerY = rect.top + rect.height / 2
            x.set(e.clientX - centerX)
            y.set(e.clientY - centerY)
          }}
          onMouseLeave={() => {
            x.set(0)
            y.set(0)
          }}
        >
          <h3 className="font-medium mb-2">3D Interactive Card</h3>
          <p className="text-sm opacity-90">Move your mouse over me!</p>
        </motion.div>

        {/* Animated Counter */}
        <motion.div
          className="bg-white p-4 rounded-lg shadow-lg text-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <h3 className="font-medium text-gray-800 mb-2">Animated Counter</h3>
          <motion.div
            key={count}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-3xl font-bold text-blue-600 mb-2"
          >
            {count}
          </motion.div>
          <motion.button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCount(count + 1)}
          >
            Increment
          </motion.button>
        </motion.div>

        {/* Toggle Animation */}
        <motion.div
          className="bg-white p-4 rounded-lg shadow-lg"
          whileHover={{ scale: 1.02 }}
        >
          <h3 className="font-medium text-gray-800 mb-2">Toggle Animation</h3>
          <motion.button
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsVisible(!isVisible)}
          >
            Toggle
          </motion.button>
          
          <AnimatePresence>
            {isVisible && (
              <motion.div
                className="mt-4 p-3 bg-green-100 rounded text-green-800"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                Content is now visible!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Staggered List */}
        <motion.div
          className="bg-white p-4 rounded-lg shadow-lg md:col-span-2"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          <h3 className="font-medium text-gray-800 mb-4">Staggered List</h3>
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((item) => (
              <motion.div
                key={item}
                className="bg-gray-100 p-2 rounded"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 }
                }}
                whileHover={{ x: 10, backgroundColor: "#e5e7eb" }}
                transition={{ duration: 0.2 }}
              >
                Item {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default MotionDemo 