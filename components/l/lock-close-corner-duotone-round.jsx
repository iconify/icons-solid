import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.fk5a-0j1c {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 3.773 2.668M8 9V7a4 4 0 0 1 8 0v2m0 7l4 4m0-4l-4 4");
}

.ft5dv1b6b {
  fill: none;
}

.pfa0wkbqq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19.773 11.668l-.926.332h-2.832A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8a4.01 4.01 0 0 1 3.773 2.668");
}
</style><g class="ft5dv1b6b"><path class="pfa0wkbqq"/><path class="fk5a-0j1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:lock-close-corner-duotone-round"} {...others} />);
}

export default Component;
