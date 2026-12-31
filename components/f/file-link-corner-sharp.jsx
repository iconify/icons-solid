import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f5hx84v-w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h3.291M19 11V9m-6-6l6 6m-6-6v6h6m-4 12a3 3 0 0 1 0-6m3 0a3 3 0 0 1 0 6m-3-3h3");
}
</style><path class="f5hx84v-w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-link-corner-sharp"} {...others} />);
}

export default Component;
