import { useState } from 'react'
import { Box, Typography, Button } from '@mui/material'
import './App.css'
import Steps from './components/Steps'

export default function App() {
  const [currentStep, setCurrentStep] = useState(0)

  const nextStep = () => {
    if (currentStep < Steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const step = Steps[currentStep]

  return (
    <Box sx={{ 
      p: 4,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      maxWidth: 600,
      height: '80vh',
    }}>
      <Box sx={{
        mt: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}>
        <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mb: 2, fontSize: '2.5rem' }}>
          {step.heading}
        </Typography>

        {step.image && (
          <img
            src={step.image}
            alt={step.heading}
            style={{ maxWidth: '60%' }}
          />
        )}

        {step.text && (
          <Typography variant="body1" sx={{ mt: 2, fontFamily: 'Playfair Display, serif', mb: 2, fontSize: '1rem' }}>
            {step.text}
          </Typography>
        )}

        {step.component}

        {step.link && (
          <Button variant="contained" href={step.link} target="_blank" rel="noopener noreferrer" 
            sx={{
              fontFamily: 'Playfair Display, serif', 
              mb: 2, 
              fontSize: '1rem', 
              textTransform: 'none',
              fontWeight: 400,
              backgroundColor: '#0A9396',
              '&:hover': {
                backgroundColor: '#94D2BD',
                boxShadow: 'none',
                color: '#333333'
              },
              boxShadow: 'none'
          }}>
            Connect me on LinkedIn 😍
          </Button>
        )}
      </Box>

      <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
        {currentStep != 0 && (
          <Button
            variant="contained"
            onClick={prevStep}
            disabled={currentStep === 0}
            sx={{ 
              fontFamily: 'Playfair Display, serif', 
              mb: 2, 
              fontSize: '1rem', 
              backgroundColor: '#577590',
              '&:hover': {
                backgroundColor: '#FCD5CE',
                boxShadow: 'none',
                color: '#577590'
              },
              boxShadow: 'none'
            }}
          >
            Previous
          </Button>
        )}

        {currentStep != Steps.length - 1 && (
          <Button
            variant="contained"
            onClick={nextStep}
            disabled={currentStep === Steps.length - 1}
            sx={{ 
              fontFamily: 'Playfair Display, serif', 
              mb: 2, 
              fontSize: '1rem', 
              backgroundColor: '#F9C74F',
              color: '#333333',
              '&:hover': {
                backgroundColor: '#F9844A',
                boxShadow: 'none',
                color: '#FCD5CE'
              },
              boxShadow: 'none'
            }}
          >
            Next
          </Button>
        )}
      </Box>
    </Box>
  )
}