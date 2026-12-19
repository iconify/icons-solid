import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycycu14lz.css';
import '../../css/x/xxme0bc9p.css';
import '../../css/x/xqdf08b9n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/m2q4uo4lc.css';
import '../../css/r/ri34cybch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ycycu14lz"/><path class="xxme0bc9p"/><path class="xqdf08b9n"/><g class="n52mgrb1s"><path class="m2q4uo4lc"/><path class="ri34cybch"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-twotone"} {...others} />);
}

export default Component;
