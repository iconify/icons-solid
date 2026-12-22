import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/upahg7b1g.css';
import '../../css/o/oq6ithrdf.css';
import '../../css/p/pnu12zbab.css';
import '../../css/y/yylr_jlcc.css';
import '../../css/m/m087_w3ah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="upahg7b1g"/><path class="oq6ithrdf"/><path class="pnu12zbab"/><path class="yylr_jlcc"/><path class="m087_w3ah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-alert"} {...others} />);
}

export default Component;
