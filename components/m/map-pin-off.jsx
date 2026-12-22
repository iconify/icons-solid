import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qc4oyb7ji.css';
import '../../css/c/cnbk0dbyl.css';
import '../../css/s/sisglivdb.css';
import '../../css/w/wgaqucc_d.css';
import '../../css/x/xs_pskb9o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qc4oyb7ji"/><path class="cnbk0dbyl"/><path class="sisglivdb"/><path class="wgaqucc_d"/><path class="xs_pskb9o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:map-pin-off"} {...others} />);
}

export default Component;
