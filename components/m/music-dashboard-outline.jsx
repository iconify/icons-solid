import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/y/y2s726bsn.css';
import '../../css/g/gx_yb_bmx.css';
import '../../css/y/yaz_b5vav.css';
import '../../css/z/zggtz8foe.css';
import '../../css/s/sagtvtbyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="y2s726bsn"/><path class="gx_yb_bmx"/><path class="yaz_b5vav"/><path class="zggtz8foe"/><path class="sagtvtbyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-dashboard-outline"} {...others} />);
}

export default Component;
