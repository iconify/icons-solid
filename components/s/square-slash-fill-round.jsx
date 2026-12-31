import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.r613f55nt {
  fill: currentColor;
  d: path("m4.968 3.554l-.726-.726A5 5 0 0 1 7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-.828 2.758ZM2 7c0-.981.286-1.94.828-2.758l16.93 16.93A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5Z");
}
</style><path class="r613f55nt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:square-slash-fill-round"} {...others} />);
}

export default Component;
