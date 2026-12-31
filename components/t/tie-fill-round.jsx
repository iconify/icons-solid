import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.d5jpfo7ad {
  fill: currentColor;
  d: path("M15.618 6H8.382l-.829-1.658A1.618 1.618 0 0 1 9 2h6a1.616 1.616 0 0 1 1.447 2.342Zm-.231 2l2.207 6.62a3 3 0 0 1-.553 2.882l-2.987 3.544a2.688 2.688 0 0 1-4.108 0l-2.987-3.544a3 3 0 0 1-.553-2.882L8.613 8Z");
}
</style><path class="d5jpfo7ad"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:tie-fill-round"} {...others} />);
}

export default Component;
