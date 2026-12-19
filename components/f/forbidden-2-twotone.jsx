import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ij3mhdcrd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/ktxcwbcso.css';
import '../../css/b/b4fi_4bhm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ij3mhdcrd"/><g class="n52mgrb1s"><path class="ktxcwbcso"/><path class="b4fi_4bhm"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forbidden-2-twotone"} {...others} />);
}

export default Component;
