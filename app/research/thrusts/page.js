import TopicList from '@/components/TopicList'
import { Action, Intro } from '@/components/Site'

export const metadata = { title: 'Research areas' }
export default function Research() {
  return (
    <>
      <Intro
        title="Research areas"
        description="Six areas of research examine the links between energy security, housing and environmental health."
      >
        <Action href="/research/study-areas">Study areas</Action>
        <Action href="/research/objectives">Project objectives</Action>
      </Intro>
      <TopicList className="wrap page" />
    </>
  )
}
