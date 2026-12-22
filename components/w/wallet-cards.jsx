import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/ccf7drpio.css';
import '../../css/p/pvvvtrbtp.css';
import '../../css/c/cppc_lvvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ccf7drpio"/><path class="pvvvtrbtp"/><path class="cppc_lvvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:wallet-cards"} {...others} />);
}

export default Component;
