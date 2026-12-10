import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.asewlgb2k {
  d: path("M6 14a1 1 0 1 0 2 0 1 1 0 1 0 -2 0");
}

.gscwveb_j {
  d: path("M15 21V6h5v15");
}

.mtc590bck {
  d: path("M16 14a1 1 0 1 0 2 0 1 1 0 1 0 -2 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oqfv9rb9x {
  d: path("M2 21h20");
}

.tkt8arb6a {
  d: path("M4 21V6h5v15");
}
</style><g class="nrj6p8qat"><path class="tkt8arb6a"/><path class="gscwveb_j"/><path class="oqfv9rb9x"/><path class="asewlgb2k"/><path class="mtc590bck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconmind:hallway-outline-regular"} {...others} />);
}

export default Component;
