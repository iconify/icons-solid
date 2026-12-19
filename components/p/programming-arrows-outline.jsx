import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rmgt_0bvs.css';
import '../../css/d/dr6qd7d6i.css';
import '../../css/y/ymz8cv61w.css';
import '../../css/k/kdix64bik.css';
import '../../css/v/vfi275lan.css';
import '../../css/d/doz4-mp1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rmgt_0bvs"/><path class="dr6qd7d6i"/><path class="ymz8cv61w"/><path class="kdix64bik"/><path class="vfi275lan"/><path class="doz4-mp1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:programming-arrows-outline"} {...others} />);
}

export default Component;
