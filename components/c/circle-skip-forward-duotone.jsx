import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.mqhfms35a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 21a9 9 0 0 1-9-9a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9m-.293-9.707l-2-2A1 1 0 0 0 8 10v4a1.002 1.002 0 0 0 1.707.707l2-2a1 1 0 0 0 0-1.414");
}

.rcq4enbna {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m6.707-2.707l2 2a1 1 0 0 1 0 1.414l-2 2C9.077 15.337 8 14.891 8 14v-4c0-.89 1.077-1.337 1.707-.707M16 9v6");
}
</style><g class="ft5dv1b6b"><path class="mqhfms35a"/><path class="rcq4enbna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:circle-skip-forward-duotone"} {...others} />);
}

export default Component;
