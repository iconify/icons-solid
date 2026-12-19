import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wakkbha5e.css';
import '../../css/v/vvun_rbfi.css';
import '../../css/n/nrlzwbbeb.css';
import '../../css/t/tyg_d6lpu.css';
import '../../css/m/mxhjpqmwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wakkbha5e"/><path class="vvun_rbfi"/><path class="nrlzwbbeb"/><path class="tyg_d6lpu"/><path class="mxhjpqmwe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-fail-bulk"} {...others} />);
}

export default Component;
