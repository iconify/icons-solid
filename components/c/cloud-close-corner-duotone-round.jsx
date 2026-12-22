import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a-0brh90f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 11h-1l-2.612 1.333A4 4 0 0 0 12 16.019V19H7A5 5 0 0 1 7 9c2-7 11-6 11 2");
}

.ft5dv1b6b {
  fill: none;
}

.g4rqidbqk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2m-2 5l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="a-0brh90f"/><path class="g4rqidbqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cloud-close-corner-duotone-round"} {...others} />);
}

export default Component;
