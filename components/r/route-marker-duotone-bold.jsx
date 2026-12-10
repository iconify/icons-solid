import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.jc8r8n72l {
  d: path("M6 5.5h12v9l-6 6 -6 -6Z");
}

.mrnq9fj4q {
  fill: currentColor;
  d: path("M6 5.5h12v9l-6 6 -6 -6Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.z0ud8rb7a {
  d: path("M9.5 10.5 12 13l2.5 -2.5");
}
</style><g class="s0phu2bbs"><path class="mrnq9fj4q"/><path class="jc8r8n72l"/><path class="z0ud8rb7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconmind:route-marker-duotone-bold"} {...others} />);
}

export default Component;
