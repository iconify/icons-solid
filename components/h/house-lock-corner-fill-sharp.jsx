import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ozhag9lun {
  fill: currentColor;
  d: path("M12 17v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l8 7A1.001 1.001 0 0 1 20 11h-1.719l-.047-.001a5.02 5.02 0 0 0-4.186 1.926a5 5 0 0 0-.772 1.419a1 1 0 0 1-.278.415A3 3 0 0 0 12 17m10 0v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0a1 1 0 0 1 1 1m-3-1a1 1 0 0 0-2 0Zm-3 2v2h4v-2Z");
}
</style><path class="ozhag9lun"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:house-lock-corner-fill-sharp"} {...others} />);
}

export default Component;
