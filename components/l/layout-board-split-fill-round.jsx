import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.p5n2w1h7k {
  fill: currentColor;
  d: path("M11 3v8H3V8a5 5 0 0 1 5-5Zm10 5h-8V3h3a5 5 0 0 1 5 5m-8 6v-4h8v4Zm-2-1v8H8a5 5 0 0 1-5-5v-3Zm2 3h8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21h-3Z");
}
</style><path class="p5n2w1h7k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:layout-board-split-fill-round"} {...others} />);
}

export default Component;
