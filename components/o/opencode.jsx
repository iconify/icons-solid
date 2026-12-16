import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.m02s3qbmo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.112 12.314h15.776v23.371H16.112zm0 7.742h15.775");
}

.qz3eg4w0f {
  width: 39px;
  height: 31.405px;
  x: 4.5px;
  y: 8.297px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}
</style><rect transform="rotate(90 24 24)" class="qz3eg4w0f"/><path class="m02s3qbmo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:opencode"} {...others} />);
}

export default Component;
