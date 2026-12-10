import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.iz-9jac4h {
  d: path("M2 18 7 6h10l5 12Z");
}

.uxyzhxvwz {
  d: path("M7 12h10");
}

.y2z9g3bsb {
  fill: currentColor;
  d: path("M2 18 7 6h10l5 12Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}
</style><g class="hntgybcog"><path class="y2z9g3bsb"/><path class="iz-9jac4h"/><path class="uxyzhxvwz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconmind:doormat-duotone-thin"} {...others} />);
}

export default Component;
