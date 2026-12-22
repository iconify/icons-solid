import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qi1ug0bli {
  fill: currentColor;
  d: path("M2 16V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v3.535a1 1 0 0 1-2 0V9H4v7a3 3 0 0 0 3 3h7a1 1 0 0 1 0 2H7a5 5 0 0 1-5-5m17-1v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="qi1ug0bli"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:window-warning-corner-fill-round"} {...others} />);
}

export default Component;
