import {
  Activity,
  BicepsFlexed,
  GlassWater,
  HeartPulse,
  Moon,
  Plus,
  Search,
  Soup,
  Upload,
  Wheat,
} from 'lucide-react'
import {
  Added,
  EmptyScreen,
  Panel,
  Picks,
  Recent,
  Row,
  Screen,
  Sheet,
  Source,
  TrackerScreen,
} from '../composite-components/index.js'
import {
  Badge,
  BarChart,
  Button,
  Card,
  Hero,
  IconButton,
  LineChart,
  MeterList,
  SectionTitle,
  Stack,
  Stats,
  Text,
} from '../core-components/index.js'
import {
  AppleLeaf,
  BigSun,
  Bottle,
  Bubble,
  BubblingTube,
  Cuff,
  Cup,
  Curry,
  Dawn,
  Document,
  Drop,
  Molecule,
  Oximeter,
  Roti,
  Scale,
  TestTubeLevel,
  Thermo,
  WaterDrop,
} from '../icons.jsx'
import { litres, minutes, store } from '../store.js'

const DAYS = [15, 16, 17, 18, 19, 20, 21]
const WEEK = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Today'].map((day, i) => [day, DAYS[i]])
const TODAY = '21 Jan 2027'

const log = (label, to) => (
  <Button to={to} icon={Plus}>
    {label}
  </Button>
)
const logReading = log('Log reading', '02.2.2')
const logMeal = log('Log meal', '02.4.2')
const logWeight = log('Log weight', '02.5.2')
const logWater = log('Log water', '02.6.3')
const logSleep = log('Log sleep', '02.7.3')
const uploadReport = (
  <Button to="02.1.4" icon={Upload}>
    Upload report
  </Button>
)
const low = <Badge kind="low">Low</Badge>

export function Health() {
  return (
    <Screen
      tab="Health"
      title="Health"
      action={<IconButton to="02.1" label="Search records" icon={Search} className="compose" />}
    >
      <Stack className="groups">
        <SectionTitle>Healthcare</SectionTitle>
        <Card className="lines">
          <Row icon={Document} title="Medical records" sub="Reports and prescriptions" to="02.1" />
        </Card>
        <SectionTitle>Fitness & Wellness</SectionTitle>
        <Card className="lines">
          <Row icon={AppleLeaf} title="Nutrition" sub="Meals, calories and macros" to="02.4" />
        </Card>
        <SectionTitle>Health Tracking</SectionTitle>
        <Card className="lines">
          <Row icon={Activity} title="Vitals" sub="Blood pressure, heart rate and more" to="02.2" />
          <Row icon={TestTubeLevel} title="Biomarkers" sub="Lab results over time" to="02.3" />
        </Card>
        <Picks
          items={[
            { icon: Scale, label: 'Weight', to: '02.5' },
            { icon: Drop, label: 'Water', to: '02.6' },
            { icon: Moon, label: 'Sleep', to: '02.7' },
          ]}
        />
      </Stack>
    </Screen>
  )
}

/* Vitals */

export function Vitals() {
  return (
    <Screen tab="Health" back="02" title="Vitals" footer={logReading}>
      <Text kind="caption">Latest readings</Text>
      <Stack>
        <Row icon={Cuff} title="Blood pressure" sub={TODAY} value="118/76" unit="mmHg" to="02.2.1" />
        <Row icon={HeartPulse} title="Heart rate" sub={TODAY} value="72" unit="bpm" />
        <Row icon={Oximeter} title="Oxygen saturation" sub="20 Jan 2027" value="98%" />
        <Row icon={Thermo} title="Temperature" sub="20 Jan 2027" value="36.7" unit="°C" />
      </Stack>
    </Screen>
  )
}

const PRESSURE = [
  { name: 'Systolic', color: '#007a63', data: [117, 119, 116, 117, 120, 119, 118] },
  { name: 'Diastolic', color: '#7a55f5', data: [74, 75, 74, 75, 78, 77, 76] },
]

export function BloodPressure() {
  return (
    <Screen tab="Health" dense back="02.2" title="Blood pressure" footer={logReading}>
      <Hero
        value="118/76"
        under={
          <>
            mmHg
            <br />
            {TODAY}
          </>
        }
      />
      <Panel title="Last 7 days" legend={PRESSURE}>
        <LineChart
          label="Blood pressure from 15 to 21 January. Systolic stays between 116 and 120, diastolic between 74 and 78."
          days={DAYS}
          series={PRESSURE}
          min={70}
          max={130}
          ticks={[70, 80, 90, 100, 110, 120, 130]}
          height={130}
        />
      </Panel>
      <Recent
        title="Recent readings"
        items={[
          [TODAY, '118/76'],
          ['19 Jan 2027', '120/78'],
          ['17 Jan 2027', '116/74'],
        ]}
      />
    </Screen>
  )
}

export function VitalsAdded() {
  return (
    <Screen tab="Health" back="02.2" title="Vitals" footer={logReading}>
      <Added from="prescription" date={TODAY}>
        <Row icon={Cuff} title="Blood pressure" sub="118/76 mmHg" to="02.2.1" />
        <Row icon={HeartPulse} title="Heart rate" sub="72 bpm" />
      </Added>
      <Source title="Prescription" date={TODAY} to="02.1.2" />
    </Screen>
  )
}

export const VitalsEmpty = () => (
  <EmptyScreen
    title="Vitals"
    footer={logReading}
    icon={HeartPulse}
    heading="No readings yet"
    text="Log a reading or upload a medical record."
  />
)

/* Biomarkers */

export function Biomarkers() {
  return (
    <Screen tab="Health" back="02" title="Biomarkers" footer={uploadReport}>
      <Text kind="caption">Latest results</Text>
      <Stack>
        <Row icon={TestTubeLevel} title="Haemoglobin" sub={TODAY} value="13.8" unit="g/dL" to="02.3.1" />
        <Row icon={BigSun} title="Vitamin D" badge={low} sub={TODAY} value="18" unit="ng/mL" to="02.3.2" />
        <Row icon={Drop} title="Fasting glucose" sub={TODAY} value="92" unit="mg/dL" />
        <Row icon={Molecule} title="Vitamin B12" sub="18 Jan 2027" value="420" unit="pg/mL" />
      </Stack>
    </Screen>
  )
}

export function Haemoglobin() {
  return (
    <Screen tab="Health" dense back="02.3" title="Haemoglobin" footer={uploadReport}>
      <Hero
        value="13.8"
        under={
          <>
            g/dL
            <br />
            {TODAY}
          </>
        }
      />
      <Panel title="Last 3 tests">
        <LineChart
          label="Haemoglobin rose from 13.1 in July to 13.5 in October and 13.8 in January."
          days={['Jul', 'Oct', 'Jan']}
          series={[{ name: 'Haemoglobin', color: '#007a63', data: [13.1, 13.5, 13.8] }]}
          min={12}
          max={13.8}
          height={128}
          values
        />
      </Panel>
      <Recent
        title="Recent results"
        items={[
          [TODAY, '13.8'],
          ['21 Oct 2026', '13.5'],
          ['21 Jul 2026', '13.1'],
        ]}
      />
    </Screen>
  )
}

export function VitaminD() {
  return (
    <Screen tab="Health" back="02.3" title="Vitamin D" footer={uploadReport}>
      <Hero className="medium" value="18 ng/mL" badge={low} under={TODAY} />
      <Card className="range">
        <h2>Lab reference range</h2>
        <strong>30–100 ng/mL</strong>
        <p>Below this lab’s range.</p>
      </Card>
      <Source title="Blood test" date={TODAY} to="02.1.4.2" />
    </Screen>
  )
}

export function BiomarkersAdded() {
  return (
    <Screen tab="Health" dense back="02.3" title="Biomarkers" footer={uploadReport}>
      <Added from="blood test" date={TODAY}>
        <Row icon={TestTubeLevel} title="Haemoglobin" sub="13.8 g/dL" to="02.3.1" />
        <Row icon={BigSun} title="Vitamin D" sub={<>18 ng/mL {low}</>} to="02.3.2" />
        <Row icon={Drop} title="Fasting glucose" sub="92 mg/dL" />
      </Added>
      <Source title="Blood test" date={TODAY} to="02.1.4.2" />
    </Screen>
  )
}

export const BiomarkersEmpty = () => (
  <EmptyScreen
    title="Biomarkers"
    footer={uploadReport}
    icon={BubblingTube}
    heading="No results yet"
    text="Upload a lab report to see your biomarkers."
  />
)

/* Nutrition */

export function Nutrition() {
  return (
    <TrackerScreen title="Nutrition" days={WEEK} trends="02.4.4" footer={logMeal}>
      <Hero className="small" value="1,240 kcal" under="Estimated total" />
      <Stats
        className="macros"
        items={[
          ['Protein', '50 g'],
          ['Carbs', '170 g'],
          ['Fat', '40 g'],
        ]}
      />
      <Text kind="caption meals">Meals</Text>
      <Stack className="slim">
        <Row icon={Dawn} title="Breakfast" value="400 kcal" />
        <Row icon={BigSun} title="Lunch" value="600 kcal" to="02.4.1" />
        <Row icon={AppleLeaf} title="Snack" value="240 kcal" />
      </Stack>
    </TrackerScreen>
  )
}

export function Meal() {
  return (
    <Screen tab="Health" dense back="02.4" title="Lunch" footer={logMeal}>
      <Hero className="meal" over="21 Jan 2027 · 1:15 pm" value="600 kcal" under="Estimated total" />
      <Stats
        className="macros with-icons"
        items={[
          ['Protein', '25 g', BicepsFlexed],
          ['Carbs', '80 g', Wheat],
          ['Fat', '20 g', Drop],
        ]}
      />
      <SectionTitle>Food items</SectionTitle>
      <div className="lines food">
        <Row icon={Roti} title="Roti" sub="2 medium" value="200 kcal" chevron={false} />
        <Row icon={Soup} title="Dal" sub="1 bowl" value="180 kcal" chevron={false} />
        <Row icon={Curry} title="Paneer curry" sub="½ bowl" value="220 kcal" chevron={false} />
      </div>
    </Screen>
  )
}

export function NutritionTrends() {
  return (
    <Screen tab="Health" dense back="02.4" title="Nutrition trends" footer={logMeal}>
      <Hero className="small" over="15–21 Jan 2027" value="1,640 kcal" under="Daily average" />
      <Panel title="Calories">
        <BarChart
          label="Daily calories from 15 to 21 January, between 1,620 and 1,770, with 1,240 so far today."
          days={DAYS}
          data={[1690, 1620, 1760, 1700, 1700, 1770, 1240]}
        />
      </Panel>
      <SectionTitle>Daily macro averages</SectionTitle>
      <MeterList
        items={[
          ['Protein', '70 g', 35, '#007a63'],
          ['Carbs', '205 g', 84, '#4fbfa3'],
          ['Fat', '60 g', 27, '#7a55f5'],
        ]}
      />
    </Screen>
  )
}

export const NutritionEmpty = () => (
  <EmptyScreen
    title="Nutrition"
    footer={logMeal}
    icon={AppleLeaf}
    heading="No meals yet"
    text="Describe your meal or share a photo in Chat."
  />
)

/* Weight */

export function Weight() {
  return (
    <TrackerScreen title="Weight" days={WEEK} trends="02.5.1" footer={logWeight}>
      <Hero icon={Scale} value="68.4 kg" under="Today at 7:30 am" />
      <Stats
        items={[
          ['7-day average', '68.6 kg'],
          ['7-day change', '−0.4 kg'],
        ]}
      />
    </TrackerScreen>
  )
}

export function WeightTrends() {
  return (
    <Screen tab="Health" dense back="02.5" title="Weight trends" footer={logWeight}>
      <Hero value="68.4 kg" under={TODAY} className="spaced" />
      <Panel title="Last 7 days">
        <LineChart
          label="Weight fell from 68.8 kg on 15 January to 68.4 kg on 21 January."
          days={DAYS}
          series={[{ name: 'Weight', color: '#007a63', data: [68.8, 68.7, 68.6, 68.7, 68.6, 68.5, 68.4] }]}
          min={67.9}
          max={68.9}
          height={128}
        />
      </Panel>
      <Recent
        title="Recent readings"
        items={[
          [TODAY, '68.4 kg'],
          ['20 Jan 2027', '68.5 kg'],
          ['19 Jan 2027', '68.6 kg'],
        ]}
      />
    </Screen>
  )
}

export function WeightAdded() {
  return (
    <Screen tab="Health" back="02.5" title="Weight" footer={logWeight}>
      <Added from="prescription" date={TODAY}>
        <Row icon={Scale} title="Weight" sub="68.4 kg" to="02.5.1" />
      </Added>
      <Source title="Prescription" date={TODAY} to="02.1.2" />
    </Screen>
  )
}

export const WeightEmpty = () => (
  <EmptyScreen
    title="Weight"
    footer={logWeight}
    icon={Scale}
    heading="No readings yet"
    text="Log your first weight in Chat."
  />
)

/* Water */

const drink = (ml) => () => {
  store.water += ml
  store.lastDrink = `${ml} mL · now`
}

export function Water({ sheet }) {
  return (
    <TrackerScreen
      title="Water"
      days={WEEK}
      trends="02.6.1"
      footer={logWater}
      overlay={
        sheet && (
          <Sheet title="Log water" close="02.6" centered>
            <Picks
              items={[
                { icon: Cup, label: '200 mL', to: '02.6', onClick: drink(200) },
                { icon: GlassWater, label: '250 mL', to: '02.6', onClick: drink(250) },
                { icon: Bottle, label: '500 mL', to: '02.6', onClick: drink(500) },
              ]}
            />
            <Row icon={Bubble} title="Other amount in Chat" to="02.6.2" className="other" />
          </Sheet>
        )
      }
    >
      <Hero className={sheet ? 'compact' : ''} icon={WaterDrop} value={litres(store.water)} under="Today’s total" />
      <Stats
        items={[
          ['Last drink', store.lastDrink],
          ['7-day average', '1.8 L'],
        ]}
      />
    </TrackerScreen>
  )
}

export function WaterTrends() {
  return (
    <Screen tab="Health" dense back="02.6" title="Water trends" footer={logWater}>
      <Hero className="small" over="15–21 Jan 2027" value="1.8 L" under="Daily average" />
      <Panel title="Water intake">
        <BarChart
          label={`Daily water from 15 to 21 January, between 1.7 and 1.9 litres, with ${litres(store.water)} so far today.`}
          days={DAYS}
          data={[1800, 1700, 1900, 1800, 1800, 1900, store.water]}
        />
      </Panel>
      <Recent
        title="Recent days"
        items={[
          [TODAY, litres(store.water)],
          ['20 Jan 2027', '1.9 L'],
          ['19 Jan 2027', '1.8 L'],
        ]}
      />
    </Screen>
  )
}

export const WaterEmpty = () => (
  <EmptyScreen
    title="Water"
    footer={logWater}
    icon={WaterDrop}
    heading="No water logged yet"
    text="Log your first drink to get started."
  />
)

/* Sleep */

const slept = (duration, bedtime) => () => {
  store.sleep = duration
  store.bedtime = bedtime
}

export function Sleep({ sheet }) {
  return (
    <TrackerScreen
      title="Sleep"
      days={WEEK}
      trends="02.7.1"
      footer={logSleep}
      overlay={
        sheet && (
          <Sheet title="Log sleep" close="02.7" centered>
            <Picks
              items={[
                { label: '7h', to: '02.7', onClick: slept('7h', '11:00 pm') },
                { label: '7h 30m', to: '02.7', onClick: slept('7h 30m', '10:30 pm') },
                { label: '8h', to: '02.7', onClick: slept('8h', '10:00 pm') },
              ]}
            />
            <Row icon={Bubble} title="Other duration in Chat" to="02.7.2" className="other" />
          </Sheet>
        )
      }
    >
      <Hero className={sheet ? 'compact' : ''} icon={Moon} value={store.sleep} under="Last night" />
      <Stats
        items={[
          ['Bedtime', store.bedtime],
          ['Wake-up', '6:00 am'],
        ]}
      />
    </TrackerScreen>
  )
}

export function SleepTrends() {
  return (
    <Screen tab="Health" dense back="02.7" title="Sleep trends" footer={logSleep}>
      <Hero className="small" over="15–21 Jan 2027" value="7h 15m" under="Nightly average" />
      <Panel title="Sleep duration">
        <BarChart
          label={`Nightly sleep from 15 to 21 January, about 7 hours, with ${store.sleep} last night.`}
          days={DAYS}
          data={[435, 435, 435, 435, 420, 435, minutes(store.sleep)]}
        />
      </Panel>
      <Recent
        title="Recent nights"
        items={[
          [TODAY, store.sleep],
          ['20 Jan 2027', '7h 15m'],
          ['19 Jan 2027', '7h 00m'],
        ]}
      />
    </Screen>
  )
}

export const SleepEmpty = () => (
  <EmptyScreen
    title="Sleep"
    footer={logSleep}
    icon={Moon}
    heading="No sleep logged yet"
    text="Log your first night to get started."
  />
)
