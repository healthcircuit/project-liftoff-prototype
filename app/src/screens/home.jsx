import { ChevronRight, Moon } from 'lucide-react'
import { Row, Screen } from '../composite-components/index.js'
import { DateHeading, Stack, Tile } from '../core-components/index.js'
import { AppleLeaf, Document, Drop, Scale } from '../icons.jsx'
import { litres, store } from '../store.js'

export function Home({ notifications }) {
  const left = 2000 - store.water
  return (
    <Screen tab="Home" notifications={notifications}>
      <DateHeading title="Today" date="18 Jan 2027" />
      <div className="tiles">
        <Tile
          icon={Moon}
          title="Sleep"
          value={store.sleep}
          sub={store.sleep === '7h 30m' ? '30 min more than your 7-day average' : 'Last night'}
          to="02.7"
        />
        <Tile
          icon={Drop}
          title="Water"
          value={`${litres(store.water).slice(0, -2)} of 2 L`}
          sub={left > 0 ? `${left} ml to goal` : 'Goal reached'}
          to="02.6"
        />
      </div>
      <Stack className="home-rows">
        <Row
          icon={AppleLeaf}
          title="Nutrition"
          sub="Breakfast and lunch logged"
          value="1,240 kcal"
          to="02.4"
          chevron={false}
          className="teal"
        />
        <Row
          icon={Scale}
          title="Weight"
          sub="Down 0.3 kg this week"
          value="68.4 kg"
          to="02.5"
          chevron={false}
          className="coral"
        />
        <Row
          icon={Document}
          title="New blood test"
          sub="3 results to confirm before saving."
          note={
            <span className="review">
              Review <ChevronRight />
            </span>
          }
          to="02.3.3"
          chevron={false}
        />
      </Stack>
    </Screen>
  )
}
