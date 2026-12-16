import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/x/x23nkbcpn.css';
import '../../css/u/un4unib-u.css';
import '../../css/c/cjzaifbqc.css';
import '../../css/b/bmczhccwl.css';
import '../../css/t/t_1nds19b.css';
import '../../css/u/uinybozkj.css';
import '../../css/q/qc5xoyb1c.css';
import '../../css/o/ow7e9le_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="wm-shadow x23nkbcpn"/><path class="un4unib-u wm-k"/><path class="cjzaifbqc wm-k"/><path class="bmczhccwl wm-k"/><path class="t_1nds19b wm-k"/><path class="uinybozkj wm-k"/><path class="qc5xoyb1c wm-k"/><path class="ow7e9le_k wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-teen"} {...others} />);
}

export default Component;
