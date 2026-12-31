import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.xl3tphs7e {
  fill: currentColor;
  d: path("M3 7h6a1 1 0 0 1 0 2H7v7a1 1 0 0 1-2 0V9H3a1 1 0 0 1 0-2m9 9V8a1.002 1.002 0 0 1 1.707-.707L17 10.586l3.293-3.293A1 1 0 0 1 22 8v8a1 1 0 0 1-2 0v-5.586l-2.293 2.293a1 1 0 0 1-1.414 0L14 10.414V16a1 1 0 0 1-2 0");
}
</style><path class="xl3tphs7e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:trademark-fill-round"} {...others} />);
}

export default Component;
