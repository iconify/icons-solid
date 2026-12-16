import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.buz83nfwn {
  d: path("M1.7191 4.7593L9.0001 11L1.6508 17.2993M19 19L10 19");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nv_98_bps {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M18 4C20.7614 4 23 6.2386 23 9C23 11.7614 20.7614 14 18 14C15.2386 14 13 11.7614 13 9C13 6.2386 15.2386 4 18 4ZM18 7.5C17.1716 7.5 16.5 8.1716 16.5 9C16.5 9.8284 17.1716 10.5 18 10.5C18.8284 10.5 19.5 9.8284 19.5 9C19.5 8.1716 18.8284 7.5 18 7.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="buz83nfwn"/><path clip-rule="evenodd" class="nv_98_bps"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:terminal-record-sharp-fill"} {...others} />);
}

export default Component;
