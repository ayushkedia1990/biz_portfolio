import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material'

type FaqItemProps = {
  id: string
  question: string
  answer: string
  expanded: boolean
  onChange: () => void
}

export function FaqItem({ id, question, answer, expanded, onChange }: FaqItemProps) {
  const answerId = `${id}-answer`
  const questionId = `${id}-question`
  return (
    <Accordion
      expanded={expanded}
      onChange={onChange}
      disableGutters
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        backgroundColor: expanded ? (theme) => theme.brand.bg.subtle : 'transparent',
        transition: 'background-color 180ms ease',
      }}
    >
      <AccordionSummary
        id={questionId}
        aria-controls={answerId}
        expandIcon={
          <Box
            aria-hidden="true"
            sx={{
              display: 'grid',
              placeItems: 'center',
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: 1,
              borderColor: 'divider',
              color: 'text.primary',
            }}
          >
            {expanded ? <RemoveIcon fontSize="small" /> : <AddIcon fontSize="small" />}
          </Box>
        }
        sx={{
          minHeight: 76,
          px: { xs: 2, sm: 3 },
          '& .MuiAccordionSummary-content': { my: 2 },
        }}
      >
        <Typography component="h3" variant="h3" sx={{ fontSize: { xs: '1rem', sm: '1.125rem' } }}>
          {question}
        </Typography>
      </AccordionSummary>
      <AccordionDetails id={answerId} sx={{ px: { xs: 2, sm: 3 }, pt: 0, pb: 3 }}>
        {answer.split(/\n{2,}/).map((paragraph) => (
          <Typography
            component="p"
            key={paragraph}
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1.5 }}
          >
            {paragraph}
          </Typography>
        ))}
      </AccordionDetails>
    </Accordion>
  )
}
