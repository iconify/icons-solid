import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.zbkip-bmy {
  fill: currentColor;
  d: path("M10 3v8c0 .796.316 1.56.88 2.122c.563.563 1.32.879 2.116.878H13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1m3.707 8.707A1 1 0 0 1 12 11V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-4.586Z");
}
</style><path class="zbkip-bmy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:mobile-chat-corner-top-right-fill-sharp"} {...others} />);
}

export default Component;
