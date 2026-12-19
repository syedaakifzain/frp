import { ThinkingOrb } from '../thinking-orbs';

export function ThinkingOrbsBackground() {
  return (
    <div className="thinking-orbs-bg" aria-hidden="true">
      <div className="thinking-orbs-bg__item thinking-orbs-bg__item--center">
        <ThinkingOrb state="weaving" size={64} theme="dark" />
      </div>
      <div className="thinking-orbs-bg__item thinking-orbs-bg__item--left">
        <ThinkingOrb state="connecting" size={64} theme="dark" />
      </div>
      <div className="thinking-orbs-bg__item thinking-orbs-bg__item--right">
        <ThinkingOrb state="breathing" size={64} theme="dark" />
      </div>
    </div>
  );
}
