import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pfvibl_fy.css';
import '../../css/l/li3wkdi3p.css';
import '../../css/k/k-8309blu.css';
import '../../css/q/qgwaaqqva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pfvibl_fy"/><path class="li3wkdi3p"/><path class="k-8309blu"/><path class="qgwaaqqva"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-3-twotone"} {...others} />);
}

export default Component;
