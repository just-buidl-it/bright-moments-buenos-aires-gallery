import { useEffect } from "react"

const HotSpot = (conditions, setZone, ref) => {
  useEffect(
    () => {
      // @ts-ignore
      // monitorEvents(window, 'mousemove')
      let triggerTimeoutId
      let cancelId
      const clearTriggerTimeout = () => {
        if (triggerTimeoutId) {
          clearTimeout(triggerTimeoutId)
          triggerTimeoutId = null;
        }
      }

      const update = (e) => {
        // console.log('updted', e.x, e.y)
        e.preventDefault()
        clearTimeout(cancelId)
        if (ref.current) {
          ref.current.style.cursor = 'initial'
        }

        clearTriggerTimeout()

        const selectedIndex = conditions.findIndex((c) => {
          return c({ x: e.x, y: e.y })
        })
        // console.log(selectedIndex)
        if (selectedIndex > -1) {
          clearTriggerTimeout()
          triggerTimeoutId = setTimeout(() => setZone(selectedIndex), 1000)
        } else {
          setZone(undefined)
        }
        // After done moving set disappearing timeout
        cancelId = setTimeout(() => {
          if (ref.current) {
            ref.current.style.cursor = 'none'
          }
        }, 3000)
      }

      window.addEventListener('mousemove', update)
      window.addEventListener('touchmove', update)

      return () => {
        window.removeEventListener('mousemove', update)
        window.removeEventListener('touchmove', update)
      }
    },
    [...conditions, setZone]
  )
}

export default HotSpot;
