import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.z_m108joa {
  fill: currentColor;
  d: path("M22 6v1H2V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3M2 9h20v3.347a1 1 0 0 1-1.749.662a3 3 0 0 0-3.875-.531A2.99 2.99 0 0 0 15 14.99V20a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3Zm17 6v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="z_m108joa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:window-warning-corner-fill"} {...others} />);
}

export default Component;
