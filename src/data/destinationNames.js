import { destinations } from './homeContent'
import {
  listPlannerDestinationLabels,
  listPlannerSearchTerms,
} from './tripPlanner'

export const allDestinationSuggestions = [
  ...new Set([
    ...destinations.map((d) => d.name),
    ...listPlannerDestinationLabels(),
    ...listPlannerSearchTerms(),
  ]),
].sort((a, b) => a.localeCompare(b))