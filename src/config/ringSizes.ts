export const RING_SIZE_MIN = 15
export const RING_SIZE_MAX = 25
export const RING_SIZE_STEP = 0.5

export const ringSizes = Array.from(
    {
        length: (RING_SIZE_MAX - RING_SIZE_MIN) / RING_SIZE_STEP + 1,
    },
    (_, index) => RING_SIZE_MIN + index * RING_SIZE_STEP,
)
