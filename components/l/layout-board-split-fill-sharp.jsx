import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.x8kfz_bch {
  fill: currentColor;
  d: path("M11 3v8H3V4a1 1 0 0 1 1-1Zm2 5V3h7a1 1 0 0 1 1 1v4Zm0 6v-4h8v4Zm-2-1v8H4a1 1 0 0 1-1-1v-7Zm2 3h8v4a1 1 0 0 1-1 1h-7Z");
}
</style><path class="x8kfz_bch"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:layout-board-split-fill-sharp"} {...others} />);
}

export default Component;
