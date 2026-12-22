import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.etje410en {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V5a2 2 0 0 1 2-2h6m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4m-9 6H8c-2.667 0-2.667 3 0 3s2.667 3 0 3H6m8-6v6m4-6v6m-4-3h4");
}
</style><path class="etje410en"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-sh"} {...others} />);
}

export default Component;
