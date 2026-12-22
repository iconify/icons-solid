import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.xkv4hrb8a {
  fill: currentColor;
  d: path("M2 16V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5a1 1 0 0 1-2 0V9H4v7a3 3 0 0 0 3 3h4.535a1 1 0 0 1 0 2H7a5 5 0 0 1-5-5m13 0h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="xkv4hrb8a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:window-minus-corner-fill-round"} {...others} />);
}

export default Component;
