import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/shagfqkxd.css';
import '../../css/d/dtf_m7h7k.css';
import '../../css/c/cw626oiae.css';
import '../../css/y/yu2sm7vav.css';
import '../../css/q/qxu_fkhuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="shagfqkxd"/><path class="dtf_m7h7k"/><path class="cw626oiae"/><path class="yu2sm7vav"/><path class="qxu_fkhuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:hard-drive-download"} {...others} />);
}

export default Component;
