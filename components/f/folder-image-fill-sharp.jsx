import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.hrfiwt1qe {
  fill: currentColor;
  d: path("M10 3c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v11.586l-6.293-6.293a1 1 0 0 0-1.414 0L10 15.586l-2.293-2.293a1 1 0 0 0-1.414 0L2 17.586V4a1 1 0 0 1 1-1Zm-4 7a2 2 0 1 0 3.999.001A2 2 0 0 0 6 10m15.707 10.121a1 1 0 0 0 .246.181A1 1 0 0 1 21 21H3a1 1 0 0 1-.953-.698a1 1 0 0 0 .246-.181L7 15.414l2.293 2.293a1 1 0 0 0 1.414 0L15 13.414Z");
}
</style><path class="hrfiwt1qe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:folder-image-fill-sharp"} {...others} />);
}

export default Component;
