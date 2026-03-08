import Anthropic from '@anthropic-ai/sdk'

export const tools: Anthropic.Tool[] = [
  {
    name: 'search_trains',
    description: 'Search for available trains between two stations on a date',
    input_schema: {
      type: 'object',
      properties: {
        from: { type: 'string', description: 'Origin station code e.g. CSTM' },
        to: { type: 'string', description: 'Destination station code e.g. NDLS' },
        date: { type: 'string', description: 'Date in YYYY-MM-DD format' },
      },
      required: ['from', 'to', 'date'],
    },
  },
  {
    name: 'check_availability',
    description: 'Check seat availability for a specific train and class',
    input_schema: {
      type: 'object',
      properties: {
        train_number: { type: 'string' },
        travel_class: { type: 'string', enum: ['SL', '3A', '2A', '1A', 'CC', 'EC'] },
        date: { type: 'string' },
      },
      required: ['train_number', 'travel_class', 'date'],
    },
  },
  {
    name: 'mock_book_ticket',
    description: 'Mock booking — generates a fake PNR for demo purposes',
    input_schema: {
      type: 'object',
      properties: {
        train_number: { type: 'string' },
        passengers: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              age: { type: 'number' },
              gender: { type: 'string', enum: ['M', 'F', 'T'] },
            },
            required: ['name', 'age', 'gender'],
          },
        },
        travel_class: { type: 'string' },
        from: { type: 'string' },
        to: { type: 'string' },
        date: { type: 'string' },
        contact_phone: { type: 'string', description: '10-digit Indian mobile number' },
        contact_email: { type: 'string', description: 'Email address for booking confirmation' },
      },
      required: ['train_number', 'passengers', 'travel_class', 'from', 'to', 'date', 'contact_phone', 'contact_email'],
    },
  },
]
