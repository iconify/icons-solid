import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.nmy0x-btd {
  stroke-opacity: 0.4;
  d: path("M5.0718 14C4.3697 12.7838 4 11.4043 4 10C4 8.3017 4.5292 6.7269 5.4317 5.4317M8.4739 2.817C9.5376 2.2938 10.7345 2 12 2C16.4183 2 20 5.5817 20 10C20 11.2244 19.719 12.4299 19.1816 13.5248M9 18L12 18M11 22L13 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="nmy0x-btd"/><path class="ayo73pbzj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:lightbulb-off-two-tone"} {...others} />);
}

export default Component;
