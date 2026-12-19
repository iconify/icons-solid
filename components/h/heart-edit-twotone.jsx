import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtyd84c3r.css';
import '../../css/v/vdcnohbxs.css';
import '../../css/f/fq65xjtvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vtyd84c3r"/><path class="vdcnohbxs"/><path class="fq65xjtvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-edit-twotone"} {...others} />);
}

export default Component;
