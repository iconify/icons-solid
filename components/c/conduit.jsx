import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.j3uby_y6j {
  fill: none;
  stroke: currentColor;
  d: path("m39.049 21.367l-13.514.051a.447.447 0 0 1-.4-.65l7.47-14.625c.225-.44-.325-.864-.694-.536L8.654 26.274a.447.447 0 0 0 .293.78l12.337.105a.447.447 0 0 1 .404.629l-6.276 14.09c-.195.437.34.833.701.519l23.23-20.247a.447.447 0 0 0-.295-.783Z");
}
</style><path class="j3uby_y6j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:conduit"} {...others} />);
}

export default Component;
