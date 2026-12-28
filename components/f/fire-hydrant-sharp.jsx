import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.b30vlfbna {
  d: path("M12 1L12 5M7 10C7 7.2386 9.2386 5 12 5C14.7614 5 17 7.2386 17 10M4 10L20 10M7 10L7 22M17 10L17 22M3 22L21 22M7 15.5L3 15.5M3 13L3 18M17 15.5L21 15.5M21 13L21 18");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qym9mac4z {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13.5 15.5C13.5 16.3285 12.8285 17 12 17C11.1716 17 10.5 16.3285 10.5 15.5C10.5 14.6716 11.1716 14 12 14C12.8285 14 13.5 14.6716 13.5 15.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="b30vlfbna"/><path clip-rule="evenodd" class="qym9mac4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:fire-hydrant-sharp"} {...others} />);
}

export default Component;
