import { Box, Typography, Tooltip } from '@mui/material'

const testimonials = [
  { name: "– Kaisa", text: "\"The only other person i know who can make loud noise with their toes\"", tooltip: "My hidden talent" },
  { name: "– My partner", text: "\"She claims to be into arts but is actually into farts\"", tooltip: "Can't say agree with this one" },
  { name: "– My dog", text: "\"She's alright but I don't get enough treats\"", tooltip: "I think she is lying" },
]

export default function Testimonials() {
  return (
    <Box sx={{ mt: 2 }}>
      {testimonials.map((testimonial, index) => (
        <Box key={index} sx={{
            mb: 2,
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 7,
            backgroundColor: '#eed7f5',
        }}>
            <Tooltip title={testimonial.tooltip} placement="top" arrow>
                <Typography sx={{
                    fontStyle: 'italic',
                    fontFamily: 'Playfair Display, serif',
                }}>
                    {testimonial.text}
                </Typography>
                <Typography sx={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '0.8rem'
                }}>
                    {testimonial.name}
                </Typography>
            </Tooltip>
        </Box>
      ))}
    </Box>
  )
}