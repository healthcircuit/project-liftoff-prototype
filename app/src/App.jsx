import { useRoute } from './router.js'
import * as chat from './screens/chat.jsx'
import * as errors from './screens/errors.jsx'
import * as health from './screens/health.jsx'
import { Home } from './screens/home.jsx'
import * as onboarding from './screens/onboarding.jsx'
import * as profile from './screens/profile.jsx'
import * as records from './screens/records.jsx'

// One entry per wireframe: [component, props].
const SCREENS = {
  '00.1': [onboarding.Welcome],
  '00.2': [onboarding.SignIn],
  '00.3': [onboarding.VerifyNumber],
  '00.4': [onboarding.Consent],
  '00.5': [onboarding.ProfileSetup],
  '00.6': [onboarding.FirstHome],

  '01': [Home],
  '01.1': [Home],
  '01.2': [Home, { notifications: true }],

  '02': [health.Health],
  '02.1': [records.Records],
  '02.1.1': [records.BloodTest],
  '02.1.2': [records.Prescription],
  '02.1.3': [records.XRay],
  '02.1.3.1': [records.XRayExpanded],
  '02.1.4': [records.Records, { sheet: true }],
  '02.1.4.1': [records.Records, { processing: true }],
  '02.1.4.2': [records.Records, { added: true }],
  '02.1.4.3': [records.Records, { banner: records.unreadable }],
  '02.1.4.4': [records.Records, { banner: records.duplicate }],
  '02.1.4.5': [chat.RecordClarification],
  '02.1.5': [records.Records, { search: 'Blood test' }],
  '02.1.6': [records.RecordsEmpty],
  '02.2': [health.Vitals],
  '02.2.1': [health.BloodPressure],
  '02.2.2': [chat.LogReading],
  '02.2.3': [health.VitalsAdded],
  '02.2.4': [health.VitalsEmpty],
  '02.3': [health.Biomarkers],
  '02.3.1': [health.Haemoglobin],
  '02.3.2': [health.VitaminD],
  '02.3.3': [health.BiomarkersAdded],
  '02.3.4': [health.BiomarkersEmpty],
  '02.4': [health.Nutrition],
  '02.4.1': [health.Meal],
  '02.4.2': [chat.LogMeal],
  '02.4.3': [chat.LogMealPhoto],
  '02.4.4': [health.NutritionTrends],
  '02.4.5': [health.NutritionEmpty],
  '02.5': [health.Weight],
  '02.5.1': [health.WeightTrends],
  '02.5.2': [chat.LogWeight],
  '02.5.3': [health.WeightAdded],
  '02.5.4': [health.WeightEmpty],
  '02.6': [health.Water],
  '02.6.1': [health.WaterTrends],
  '02.6.2': [chat.LogWater],
  '02.6.3': [health.Water, { sheet: true }],
  '02.6.4': [health.WaterEmpty],
  '02.7': [health.Sleep],
  '02.7.1': [health.SleepTrends],
  '02.7.2': [chat.LogSleep],
  '02.7.3': [health.Sleep, { sheet: true }],
  '02.7.4': [health.SleepEmpty],

  '03': [chat.NewChat],
  '03.1': [chat.Conversation],
  '03.2': [chat.ChatHistory],
  '03.3': [chat.Attachments],
  '03.4': [chat.Processing],
  '03.5': [chat.ActionCards],
  '03.6': [chat.Clarification],

  '04': [profile.Profile],
  '04.1': [profile.PersonalDetails],
  '04.2': [profile.MedicalHistory],
  '04.3': [profile.Medications],
  '04.4': [chat.UpdateProfile],
  '04.5': [profile.Settings],
  '04.5.1': [profile.NotificationPreferences],
  '04.5.2': [profile.PrivacySettings],
  '04.5.3': [profile.ExportData],
  '04.5.4': [profile.DeleteAccount],
  '04.5.5': [profile.Settings, { logout: true }],

  '05.1': [errors.NoInternet],
  '05.2': [errors.Unavailable],
  '05.3': [errors.SessionExpired],
  '05.4': [errors.CameraDenied],
  '05.5': [errors.UploadFailed],
  '05.6': [errors.Maintenance],
}

export default function App() {
  const { id, go } = useRoute()
  const known = Object.hasOwn(SCREENS, id) ? id : '00.1'
  const [Component, props] = SCREENS[known]
  return <Component key={known} go={go} {...props} />
}
