import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qrw02ccly {
  fill: currentColor;
  d: path("M7.342 21.447a1.508 1.508 0 0 1-2.164-1.598l.751-4.506L2 11.414a1.499 1.499 0 0 1 .849-2.545l5.491-.785l2.318-4.637c.253-.509.773-.83 1.342-.829h.004c.567 0 1.085.321 1.338.829l2.318 4.637l5.491.785A1.499 1.499 0 0 1 22 11.414l-3.929 3.929l.751 4.506a1.509 1.509 0 0 1-2.164 1.598L12 19.118Zm9.349-2.22l-.593-3.555a2 2 0 0 1 .559-1.743l3.222-3.222l-4.502-.643a2 2 0 0 1-1.506-1.085L13 7.236v10.146Z");
}
</style><path class="qrw02ccly"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:star-half-fill-round"} {...others} />);
}

export default Component;
