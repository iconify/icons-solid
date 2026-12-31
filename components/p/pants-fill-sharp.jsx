import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.eje3o51xb {
  fill: currentColor;
  d: path("M18 2a1 1 0 0 1 1 1v3H5V3a1 1 0 0 1 1-1Zm1.153 6l1.837 12.859A1 1 0 0 1 20 22h-6a1 1 0 0 1-.976-.783L12 16.61l-1.024 4.607A1 1 0 0 1 10 22H4a.998.998 0 0 1-.99-1.141L4.847 8Z");
}
</style><path class="eje3o51xb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pants-fill-sharp"} {...others} />);
}

export default Component;
