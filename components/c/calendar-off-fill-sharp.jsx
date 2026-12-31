import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.p1lnxabcl {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-.824-.824A1 1 0 0 1 20 22H4a1 1 0 0 1-1-1V10h5.586l-2-2H3V5c0-.164.04-.325.117-.469L1.293 2.707a.999.999 0 1 1 1.414-1.414M15 3a1 1 0 0 1 2 0v1h3a1 1 0 0 1 1 1v3h-8c-.206 0-.407.064-.575.182L8.243 4H15Zm6 7v6.757L14.243 10Z");
}
</style><path class="p1lnxabcl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:calendar-off-fill-sharp"} {...others} />);
}

export default Component;
