import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s95wxm2ms.css';
import '../../css/g/gh5uudfrv.css';
import '../../css/a/af5aymb9x.css';
import '../../css/y/y8huqdkpn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s95wxm2ms"/><path class="gh5uudfrv"/><path class="af5aymb9x"/><path class="y8huqdkpn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:faucet"} {...others} />);
}

export default Component;
