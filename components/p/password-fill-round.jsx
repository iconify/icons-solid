import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.wfq9it12b {
  fill: currentColor;
  d: path("M8 5v2.131l1.445-.963a1 1 0 0 1 1.11 1.664L8.803 9l1.752 1.168a1 1 0 0 1-1.11 1.664L8 10.869V13a1 1 0 0 1-2 0v-2.131l-1.445.963a1 1 0 0 1-1.11-1.664L5.197 9L3.445 7.832a1 1 0 0 1 1.11-1.664L6 7.131V5a1 1 0 0 1 2 0m10 0v2.131l1.445-.963a1 1 0 0 1 1.11 1.664L18.803 9l1.752 1.168a1 1 0 0 1-1.11 1.664L18 10.869V13a1 1 0 0 1-2 0v-2.131l-1.445.963a1 1 0 0 1-1.11-1.664L15.197 9l-1.752-1.168a1 1 0 0 1 1.11-1.664L16 7.131V5a1 1 0 0 1 2 0M3 18h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}
</style><path class="wfq9it12b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:password-fill-round"} {...others} />);
}

export default Component;
