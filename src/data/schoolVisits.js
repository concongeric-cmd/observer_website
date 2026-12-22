import { ochanomizuVisit } from './ochanomizuVisit.js'
import { wakoVisit } from './wakoVisit.js'
import { boulderVisit } from './boulderVisit.js'
import { greenspringVisit } from './greenspringVisit.js'
import { fujiVisit } from './fujiVisit.js'
import { bingVisit } from './bingVisit.js'

// Identity, names, age group and pedagogy remain in schools.js.
export const visits = Object.fromEntries(
  [
    fujiVisit,
    bingVisit,
    ochanomizuVisit,
    wakoVisit,
    boulderVisit,
    greenspringVisit,
  ].map((record) => [record.schoolId, record]),
)
