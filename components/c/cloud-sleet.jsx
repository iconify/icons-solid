import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hr81y-p7q.css';
import '../../css/y/yu-tr6lbc.css';
import '../../css/v/vxiq153yq.css';
import '../../css/r/r5e4idccu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hr81y-p7q"/><path class="yu-tr6lbc"/><path class="vxiq153yq"/><path class="r5e4idccu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-sleet"} {...others} />);
}

export default Component;
