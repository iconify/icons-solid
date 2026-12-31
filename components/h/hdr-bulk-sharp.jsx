import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.o0t6n59yf {
  fill: currentColor;
  d: path("M4 11h2V8a1 1 0 0 1 2 0v8a1 1 0 0 1-2 0v-3H4v3a1 1 0 0 1-2 0V8a1 1 0 0 1 2 0Zm6-4h1a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4h-1a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1m1 8a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2Zm6-8h2a3 3 0 0 1 1.436 5.635l1.458 2.918a1 1 0 1 1-1.788.894L18.382 13H18v3a1 1 0 0 1-2 0V8a1 1 0 0 1 1-1m1 4h1a1 1 0 0 0 0-2h-1Z");
}
</style><path class="o0t6n59yf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:hdr-bulk-sharp"} {...others} />);
}

export default Component;
