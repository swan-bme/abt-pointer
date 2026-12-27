import { TEAM } from '../lib/labels.js'

// Multi-select: a build can serve several teams.
export function PracticeAreaPicker({ value, onChange }) {
  const toggle = (area) =>
    onChange(value.includes(area) ? value.filter((a) => a !== area) : [...value, area])

  return (
    <fieldset className="field segmented">
      <legend>Teams</legend>
      {TEAM.map((area) => (
        <label key={area} className="segmented-option">
          <input type="checkbox" checked={value.includes(area)} onChange={() => toggle(area)} />
          {area}
        </label>
      ))}
    </fieldset>
  )
}
