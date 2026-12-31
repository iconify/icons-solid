import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.trgohdbqq {
  fill: currentColor;
  d: path("M21 3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm-1 8v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9Zm-6 2h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2");
}
</style><path class="trgohdbqq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:archive-fill-sharp"} {...others} />);
}

export default Component;
