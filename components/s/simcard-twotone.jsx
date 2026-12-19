import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ynph25bvj.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/px0sh-bwa.css';
import '../../css/l/l-uvxlbgs.css';
import '../../css/d/dc1x19bet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ynph25bvj"/><g class="n52mgrb1s"><path class="px0sh-bwa"/><path class="l-uvxlbgs"/><path class="dc1x19bet"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-twotone"} {...others} />);
}

export default Component;
