import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/n/nd582ybvh.css';
import '../../css/h/hj0_bhvux.css';
import '../../css/h/hzl1jkbeq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="nd582ybvh"/><path class="hj0_bhvux"/><path class="hzl1jkbeq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:globe"} {...others} />);
}

export default Component;
