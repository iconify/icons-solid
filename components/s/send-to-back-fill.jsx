import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nu5lemizd {
  fill: currentColor;
  d: path("M4 2h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m11 5a2 2 0 0 1 2 2v1a1 1 0 0 1-2 0V9h-1a1 1 0 0 1 0-2ZM9 17a2 2 0 0 1-2-2v-1a1 1 0 0 1 2 0v1h1a1 1 0 0 1 0 2Zm6-4h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2");
}
</style><path class="nu5lemizd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:send-to-back-fill"} {...others} />);
}

export default Component;
