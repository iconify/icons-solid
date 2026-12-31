import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.dp-xj2tgw {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H6V6.562a2 2 0 0 1 1.515-1.94l5.515-1.38A.78.78 0 0 1 14 4zM3 21h11m4 0h3M14 5h2a2 2 0 0 1 2 2v14m-8-9h.01");
}

.ft5dv1b6b {
  fill: none;
}

.qarjr3bor {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14 21H6V6.562c0-.918.625-1.718 1.515-1.941l5.515-1.378A.78.78 0 0 1 14 4Z");
}
</style><g class="ft5dv1b6b"><path class="qarjr3bor"/><path class="dp-xj2tgw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:door-open-duotone"} {...others} />);
}

export default Component;
