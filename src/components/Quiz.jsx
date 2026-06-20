import { useState } from 'react'
import { Box, Typography } from '@mui/material'

const options = [
  {
    statement: "I accidentally called the radio when I was supposed to call to an airline's customer service and ended up in the radio show.",
    isTrue: true,
  },
  {
    statement: "My partner got 4 stitches because I fell off a horse I was riding the first time ever.",
    isTrue: true,
  },
  {
    statement: "I can not stand thrillers or crime shows, they make me so anxious that I can't sleep for days.",
    isTrue: false,
  },
]

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5)
}

export default function Quiz() {
  const [shuffledOptions] = useState(() => shuffleArray(options))
  const [selected, setSelected] = useState(null)

  return (
    <Box sx={{ mt: 2 }}>
      {shuffledOptions.map((option, index) => (
        <Box
          key={index}
          onClick={() => setSelected(option)}
          sx={{
            mb: 2,
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 7,
            backgroundColor: selected === option ? '#FCD5CE' : '#FFE5D9',
            cursor: 'pointer',
          }}
        >
            <Typography sx={{ fontFamily: 'Playfair Display, serif' }}>{option.statement}</Typography>
        </Box>
      ))}

      {selected && (
        <Typography sx={{ fontFamily: 'Playfair Display, serif' }}>
          {selected.isTrue
            ? '❌ Oopsieee, that is actually true!'
            : '🎉 NICEEE! Well done, that is the lie!'}
        </Typography>
      )}
    </Box>
  )
}