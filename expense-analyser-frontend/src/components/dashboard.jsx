import React from 'react'
import Radar from './ui/RadarBG';

const dashboard = () => {
  return (
    <div>
        <Radar
            speed={0.6}
            scale={0.5}
            ringCount={5}
            spokeCount={10}
            ringThickness={0.01}
            spokeThickness={0.01}
            sweepSpeed={1.1}
            sweepWidth={1}
            sweepLobes={2}
            color="#9f29ff"
            backgroundColor="#000000"
            falloff={0.8}
            brightness={0.9}
            enableMouseInteraction
            mouseInfluence={0.1}
        />
    </div>
  )
}

export default dashboard