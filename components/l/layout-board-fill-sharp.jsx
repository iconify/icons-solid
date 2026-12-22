import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ctz2tq-6e {
  fill: currentColor;
  d: path("M11 8H3V4a1 1 0 0 1 1-1h7Zm10 6h-8V3h7a1 1 0 0 1 1 1Zm-10-4v11H4a1 1 0 0 1-1-1V10Zm2 11v-5h8v4a1 1 0 0 1-1 1Z");
}
</style><path class="ctz2tq-6e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:layout-board-fill-sharp"} {...others} />);
}

export default Component;
