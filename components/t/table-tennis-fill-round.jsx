import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.w4qtsx68l {
  fill: currentColor;
  d: path("M18.158 3.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558M16.186 5.4L5.4 16.186A7.71 7.71 0 0 1 2.466 8.37a7.71 7.71 0 0 1 13.72-2.97m-3.409 11.792a7.73 7.73 0 0 1-5.554 0l9.969-9.969a7.73 7.73 0 0 1 0 5.554L21 16.586a2 2 0 0 1 0 2.828L19.414 21a2 2 0 0 1-2.828 0Z");
}
</style><path class="w4qtsx68l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:table-tennis-fill-round"} {...others} />);
}

export default Component;
