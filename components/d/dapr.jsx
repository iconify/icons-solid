import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kl6t9qqwz.css';
import '../../css/w/wgsxopbjs.css';
import '../../css/s/sb-ow4v-f.css';
import '../../css/i/if4a8lbhp.css';

const viewBox = {"width":128,"height":128};
const content = `<rect class="kl6t9qqwz"/><path class="wgsxopbjs"/><rect class="sb-ow4v-f"/><path class="if4a8lbhp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:dapr"} {...others} />);
}

export default Component;
