import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gxza49bof {
  fill: currentColor;
  d: path("M2 19V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1m5-8V9a1 1 0 0 0-2 0v3a1 1 0 0 0 1 1h3v2a1 1 0 0 0 2 0V9a1 1 0 0 0-2 0v2Zm8 4v-1.586l2.293 2.293a.999.999 0 1 0 1.414-1.414L16.414 12l2.293-2.293a.999.999 0 1 0-1.414-1.414L15 10.586V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0");
}
</style><path class="gxza49bof"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:badge-4k-fill-sharp"} {...others} />);
}

export default Component;
