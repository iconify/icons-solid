import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.n46ogfbed {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m8 10l2 2l-4 4l-4-4l4-4Z");
}

.zfqtx-p3s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 10l2 2l-4 4l-4-4l4-4zm4-2l4 4l-4 4m6-8l4 4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="n46ogfbed"/><path class="zfqtx-p3s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:keyframes-alt-duotone-sharp"} {...others} />);
}

export default Component;
