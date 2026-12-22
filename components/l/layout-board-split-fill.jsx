import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.k2l41d4ve {
  fill: currentColor;
  d: path("M11 3v8H3V6a3 3 0 0 1 3-3Zm2 5V3h5a3 3 0 0 1 3 3v2Zm0 6v-4h8v4Zm-2-1v8H6a3 3 0 0 1-3-3v-5Zm2 3h8v2a3 3 0 0 1-3 3h-5Z");
}
</style><path class="k2l41d4ve"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:layout-board-split-fill"} {...others} />);
}

export default Component;
