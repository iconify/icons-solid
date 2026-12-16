import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.jztir5k5f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.245 20.699c-9.83 2.634-30.365 9.327-31.806 14.707c-1.097 4.094 8.808 2.066 10.424-3.963c1.04-3.88-4.924-8.196-4.11-14.187c.364-2.673 2.706-4.643 7.168-7.22");
}
</style><circle class="cpk0fnbgt"/><path class="jztir5k5f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:motorola-signature-club"} {...others} />);
}

export default Component;
