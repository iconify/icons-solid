import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/woyuece4y.css';
import '../../css/p/px0sh-bwa.css';
import '../../css/l/l-uvxlbgs.css';
import '../../css/d/dc1x19bet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="woyuece4y"/><path class="px0sh-bwa"/><path class="l-uvxlbgs"/><path class="dc1x19bet"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-broken"} {...others} />);
}

export default Component;
