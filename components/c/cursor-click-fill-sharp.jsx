import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.tuy7_acer {
  fill: currentColor;
  d: path("M10 3a1 1 0 0 1 2 0v3a1 1 0 0 1-2 0ZM4.293 5.707a.999.999 0 1 1 1.414-1.414l2 2a.999.999 0 1 1-1.414 1.414Zm12-1.414a.999.999 0 1 1 1.414 1.414l-2 2a.999.999 0 1 1-1.414-1.414ZM3 12a1 1 0 0 1 0-2h3a1 1 0 0 1 0 2Zm8.316-1.949l9 3a1 1 0 0 1 .131 1.843l-3.702 1.851l-1.851 3.702a1 1 0 0 1-1.843-.131l-3-9a1.001 1.001 0 0 1 1.265-1.265m-5.609 7.656a.999.999 0 1 1-1.414-1.414l2-2a.999.999 0 1 1 1.414 1.414Z");
}
</style><path class="tuy7_acer"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cursor-click-fill-sharp"} {...others} />);
}

export default Component;
