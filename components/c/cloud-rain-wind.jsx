import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/plnfeob1n.css';
import '../../css/i/il1w2sb9p.css';
import '../../css/n/nyx-enbdh.css';
import '../../css/q/qpnlfcsam.css';
import '../../css/k/k6_v4lcud.css';
import '../../css/y/yur7z5bli.css';
import '../../css/b/bhww8wbvv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="plnfeob1n"/><path class="il1w2sb9p"/><path class="nyx-enbdh"/><path class="qpnlfcsam"/><path class="k6_v4lcud"/><path class="yur7z5bli"/><path class="bhww8wbvv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-rain-wind"} {...others} />);
}

export default Component;
