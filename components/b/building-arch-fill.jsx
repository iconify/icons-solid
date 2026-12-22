import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.pvft5ssvd {
  fill: currentColor;
  d: path("M21 22h-6v-7a3 3 0 1 0-6 0v7H3a1 1 0 0 1 0-2V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v13a1 1 0 0 1 0 2");
}
</style><path class="pvft5ssvd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:building-arch-fill"} {...others} />);
}

export default Component;
