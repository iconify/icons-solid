import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.m3tapxbuz {
  fill: currentColor;
  d: path("M5 6h2V5a1 1 0 0 1 2 0v1h2V5a1 1 0 0 1 2 0v1h6V3a1 1 0 0 1 2 0v17a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2V3a1 1 0 0 1 2 0Zm8 3a1 1 0 0 1-2 0V8H9v1a1 1 0 0 1-2 0V8H5v6h6v-1a1 1 0 0 1 2 0v1h2v-1a1 1 0 0 1 2 0v1h2V8h-6Zm4 8a1 1 0 0 1-2 0v-1h-2v1a1 1 0 0 1-2 0v-1H5v4h14v-4h-2Z");
}
</style><path class="m3tapxbuz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:abacus-fill-sharp"} {...others} />);
}

export default Component;
