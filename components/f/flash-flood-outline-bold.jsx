import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cqw1yd37m {
  d: path("M13.5 2 11 4.5h2.5L11 7");
}

.hsdocabsb {
  d: path("m3 13 2.5 -2.5L8 13l2.5 -2.5L13 13l2.5 -2.5L18 13l2.5 -2.5");
}

.p759u9b6l {
  d: path("m3 18 2.5 -2.5L8 18l2.5 -2.5L13 18l2.5 -2.5L18 18l2.5 -2.5");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}
</style><g class="s0phu2bbs"><path class="cqw1yd37m"/><path class="hsdocabsb"/><path class="p759u9b6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconmind:flash-flood-outline-bold"} {...others} />);
}

export default Component;
