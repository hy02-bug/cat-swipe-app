import React, { useEffect, useImperativeHandle, forwardRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

// A Framer Motion based swipe stack. Props:
// - cards: array of {id, url}
// - onSwipe: function(card, direction) called when a card is dismissed
const SwipeMotion = forwardRef(function SwipeMotion({ cards = [], onSwipe = () => {} }, ref) {
const [dismissRequest, setDismissRequest] = React.useState(null)

  // expose swipe method to parent via ref
useImperativeHandle(ref, () => ({
    swipe: (dir) => {
    const top = cards[cards.length - 1]
    if (!top) return
    setDismissRequest({ id: top.id, dir })
    }
}))

return (
    <div className="card-grid" style={{ position: 'relative', width: '100%', height: '100%' }}>
    {cards.map((card) => (
        <Card
        key={card.id}
        {...card}
        cards={cards}
        dismissRequest={dismissRequest}
        clearDismiss={() => setDismissRequest(null)}
        onSwipeDirection={(dir) => onSwipe(card, dir)}
        />
    ))}
    </div>
)
})

export default SwipeMotion

// Card component
function Card({ id, url, cards, onSwipeDirection, dismissRequest, clearDismiss }) {
const x = useMotionValue(0)

const rotateRaw = useTransform(x, [-150, 150], [-18, 18])
const opacity = useTransform(x, [-150, 0, 150], [0, 1, 0])

const isFront = id === cards[cards.length - 1]?.id

  // rotate adds a small offset for non-front cards, for nicer stack look
const rotate = useTransform(rotateRaw, value => {
    const offset = isFront ? 0 : id % 2 ? 6 : -6
    return `${value + offset}deg`
})

const handleDragEnd = (_, info) => {
    const velocity = info.velocity.x
    const moved = Math.abs(x.get()) > 120 || Math.abs(velocity) > 500
    if (moved) {
    const dir = x.get() > 0 ? 'right' : 'left'
      // animate the card away by setting x to large value
    const endX = dir === 'right' ? 1000 : -1000
      // set motion value directly to trigger exit animation
    x.set(endX)
      // call callbacks after a short delay to allow animation
    setTimeout(() => {
        onSwipeDirection(dir)
    }, 220)
    } else {
      // reset handled automatically by framer when drag ends (no explicit code needed)
    }
}

  // respond to programmatic dismiss requests
useEffect(() => {
    if (dismissRequest?.id === id) {
    const dir = dismissRequest.dir
      const endX = dir === 'right' ? 1000 : -1000
      x.set(endX)
      setTimeout(() => {
        onSwipeDirection(dir)
        clearDismiss()
      }, 220)
    }
  }, [dismissRequest, clearDismiss, id, onSwipeDirection, x])

  return (
    <motion.img
      src={url}
      alt={`cat-${id}`}
      className="tinderCard"
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        x,
        opacity,
        rotate,
        touchAction: 'pan-y',
        cursor: isFront ? 'grab' : 'default',
        zIndex: id === cards[cards.length - 1]?.id ? 2 : 1,
      }}
      animate={{ scale: isFront ? 1 : 0.98 }}
      drag={isFront ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.16}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: 'grabbing' }}
      loading="lazy"
    />
  )
}
