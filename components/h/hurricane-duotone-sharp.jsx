import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cahctbb3v {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 12a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4 0h.01M8 12c0-5 3-9 7-9c2 0 3.7.8 5 2m-4 7c0 5-3 9-7 9c-2 0-3.7-.8-5-2");
}

.ft5dv1b6b {
  fill: none;
}

.wr3o29zyk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 16a4 4 0 1 1 0-8a4 4 0 0 1 0 8");
}
</style><g class="ft5dv1b6b"><path class="wr3o29zyk"/><path class="cahctbb3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:hurricane-duotone-sharp"} {...others} />);
}

export default Component;
