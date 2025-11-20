import React, { useState, useEffect, useRef } from 'react'
import TinderCard from 'react-tinder-card'
import SwipeMotion from './SwipeMotion'
import './App.css'
import placeholderImg from './assets/ada.svg'

const FETCH_LIMIT = 10

export default function App() {
  const USE_MOTION = true
  const [cats, setCats] = useState([])
  const [liked, setLiked] = useState([])
  const [swipedCount, setSwipedCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showSummary, setShowSummary] = useState(false)
  const childRefs = useRef({})
  const [isAnimating, setIsAnimating] = useState(false)
  const motionRef = useRef(null)

  useEffect(() => {
    fetchCats()
  }, [])

  // ============================
  // FIXED + CLEAN FETCH FUNCTION
  // ============================
  async function fetchCats() {
    setLoading(true)
    setError(null)
    setShowSummary(false)
    setLiked([])
    setSwipedCount(0)

    try {
      const res = await fetch(`https://cataas.com/api/cats?limit=${FETCH_LIMIT}`)
      if (!res.ok) throw new Error(`Cataas API responded ${res.status}`)

      const data = await res.json()

      // Cataas may return either an array or an object like { value: [...] }
      const items = Array.isArray(data) ? data : (Array.isArray(data?.value) ? data.value : [])

      if (!items.length) {
        console.warn('Unexpected Cataas response shape:', data)
      }

      const formatted = items.map((cat, i) => {
        const id = cat._id || cat.id || `fallback-${i}`

        const url = id && !String(id).startsWith('fallback')
          ? `https://cataas.com/cat/${id}`
          : `https://cataas.com/cat?random=${i}-${Date.now()}`

        return {
          id: `${id}-${i}`,
          url
        }
      })


      setCats(formatted)
      setTotalCount(formatted.length)

      // initialize ref map (will be filled lazily in render)
      childRefs.current = {}
    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to fetch cats')
    } finally {
      setLoading(false)
    }
  }

  function handleSwipe(direction, cat) {
    if (direction === 'right') {
      setLiked(prev => [...prev, cat]);
    }

    // NOTE: do NOT remove the card here — removal is handled in onCardLeftScreen
    // Removing here + in onCardLeftScreen caused double-removal and ref/index mismatch.
    console.log('onSwipe', { direction, id: cat.id })

    setSwipedCount(prev => {
      const next = prev + 1;

      if (next >= totalCount) {
        setTimeout(() => setShowSummary(true), 300);
      }

      return next;
    });
    // ensure programmatic swipe is unlocked after swipe completes
    setIsAnimating(false)
  }


  function handleCardLeft(id) {
    console.log('onCardLeftScreen', { id })
    setCats(prev => prev.filter(c => c.id !== id))
    // remove ref for this id
    if (childRefs.current && childRefs.current[id]) {
      delete childRefs.current[id]
    }
    // allow next programmatic swipe after the card has fully left
    setIsAnimating(false)
  }

  function handleRestart() {
    fetchCats()
  }

  function swipe(dir) {
    if (isAnimating) return
    if (USE_MOTION) {
      const ref = motionRef.current
      if (!ref || !ref.swipe) return
      setIsAnimating(true)
      try {
        ref.swipe(dir)
      } catch (err) {
        console.error('motion swipe failed', err)
        setIsAnimating(false)
      }
      return
    }

    // fallback (TinderCard refs)
    const top = cats[cats.length - 1]
    if (!top) return
    const ref = childRefs.current?.[top.id]
    if (ref?.current?.swipe) {
      setIsAnimating(true)
      try {
        ref.current.swipe(dir)
      } catch (err) {
        console.error('swipe call failed', err)
        setIsAnimating(false)
      }
    }
  }

  // ======================
  // CONDITIONAL RENDER UI
  // ======================
  if (loading)
    return (
      <div className="App">
        <h1>Cat Tinder 😺</h1>
        <p>Loading cats…</p>
      </div>
    )

  if (error)
    return (
      <div className="App">
        <h1>Cat Tinder 😺</h1>
        <p style={{ color: 'red' }}>Error: {error}</p>
        <button onClick={fetchCats}>Retry</button>
      </div>
    )

  return (
    <div className="App">
      <h1>Cat Tinder 😺</h1>

      {!showSummary ? (
        <>
          <p className="hint">Swipe right to like, left to dislike</p>

          {USE_MOTION ? (
            <div className="cardContainer">
              <SwipeMotion
                ref={motionRef}
                cards={cats}
                onSwipe={(card, dir) => {
                  // card is the removed card from SwipeMotion
                  handleSwipe(dir, card)
                  // ensure it's removed from state
                  setCats(prev => prev.filter(c => c.id !== card.id))
                }}
              />
            </div>
          ) : (
            <div className="cardContainer">
              {cats.map((cat, idx) => {
                // ensure there's a ref for this id
                if (!childRefs.current[cat.id]) childRefs.current[cat.id] = React.createRef()
                return (
                <TinderCard
                  key={cat.id}
                  className={`swipe tinderCard`}
                  style={{ zIndex: idx }}
                  ref={childRefs.current[cat.id]}
                  onSwipe={(dir) => handleSwipe(dir, cat)}
                  onCardLeftScreen={() => handleCardLeft(cat.id)}
                  preventSwipe={["up", "down"]}
                >
                  <img
                    src={`${cat.url}?w=600&h=600`}
                    alt={`cat-${cat.id}`}
                    width="600"
                    height="600"
                    referrerPolicy="no-referrer"
                    onLoad={() => console.log('img loaded', cat.url)}
                    onError={(e) => {
                      console.error('img error', cat.url, e)
                      e.currentTarget.onerror = null
                      e.currentTarget.src = placeholderImg
                    }}
                  />
                </TinderCard>
              )})}
            </div>
          )}

          

          <div className="controls">
            <button className="btn control-btn dislike" onClick={() => swipe("left")} disabled={isAnimating} aria-disabled={isAnimating}>
              Dislike
            </button>
            <button className="btn control-btn like" onClick={() => swipe("right")} disabled={isAnimating} aria-disabled={isAnimating}>
              Like
            </button>
          </div>

          <div className="progress">{swipedCount} / {totalCount} swiped</div>

          
        </>
      ) : (
        <div className="summary">
          <h2>Results</h2>
          <p>You liked <strong>{liked.length}</strong> cats.</p>

          {liked.length > 0 ? (
            <div className="likedGrid">
              {liked.map(cat => (
                <div className="likedItem" key={cat.id}>
                  <img
                    src={`${cat.url}?w=400&h=400`}
                    alt="liked-cat"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = placeholderImg
                    }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p>No liked cats. Try again!</p>
          )}

          <div className="summaryActions">
            <button className="btn" onClick={handleRestart}>
              Try again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
