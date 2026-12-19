import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/mmgh7ud6i.css';
import '../../css/k/ktwrf2bnf.css';
import '../../css/n/nbt4sebro.css';
import '../../css/r/rh-hgtbsk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="mmgh7ud6i"/><path class="ktwrf2bnf"/><path class="nbt4sebro"/><path class="rh-hgtbsk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-twotone"} {...others} />);
}

export default Component;
