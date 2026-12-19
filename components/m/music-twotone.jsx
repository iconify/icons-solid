import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dbhcfcbsq.css';
import '../../css/r/rsjw6-9_o.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/yxggep-rz.css';
import '../../css/b/bj1wk2bka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dbhcfcbsq"/><path class="rsjw6-9_o"/><g class="n52mgrb1s"><path class="yxggep-rz"/><path class="bj1wk2bka"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-twotone"} {...others} />);
}

export default Component;
