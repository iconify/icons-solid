import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.j2jlcmvhb {
  fill: currentColor;
  d: path("M13 2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2Zm0 2h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2m-4 7a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Zm3 0a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2Zm-2.99 4H9a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M15 15h-3a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2");
}
</style><path class="j2jlcmvhb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:clipboard-list-fill-round"} {...others} />);
}

export default Component;
