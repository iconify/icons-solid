import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.igj1bdclg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v4.253h-.975A8.01 8.01 0 0 0 10.247 20H3V4h7Z");
}

.ujg8rrb7y {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.063 20H3V4h7l2 2h9v4.253M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><g class="ft5dv1b6b"><path class="igj1bdclg"/><path class="ujg8rrb7y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:folder-clock-corner-duotone-sharp"} {...others} />);
}

export default Component;
