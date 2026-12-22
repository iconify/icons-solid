import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.feqr11d2q {
  stroke-opacity: 0.4;
  d: path("m3 11l4.84-4.84a2 2 0 0 1 2.524-.25l3.272 2.18a2 2 0 0 0 2.523-.25L21 3");
}

.np38kwbmn {
  d: path("M7 16v4m6-6v6m6-8v8M3 4v14a2 2 0 0 0 2 2h16");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="feqr11d2q"/><path class="np38kwbmn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chart-combo-duocolor"} {...others} />);
}

export default Component;
