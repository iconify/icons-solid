import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.o34i9eb4z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6M7 15H5c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2m3 0v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2m7 2v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2");
}
</style><path class="o34i9eb4z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-cpp-sharp"} {...others} />);
}

export default Component;
