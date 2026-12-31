import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.s4ea95c4f {
  fill: currentColor;
  d: path("M18 4a1 1 0 0 1 1 1v3H5V5a1 1 0 0 1 1-1Zm1.344 6l2.614 8.713A1 1 0 0 1 21 20h-7a1 1 0 0 1-.928-.629L12 16.693l-1.072 2.678A1 1 0 0 1 10 20H3a.997.997 0 0 1-.958-1.287L4.656 10Z");
}
</style><path class="s4ea95c4f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:shorts-fill-sharp"} {...others} />);
}

export default Component;
