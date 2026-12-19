import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_isfdciy.css';
import '../../css/e/el3xd7brk.css';
import '../../css/m/mvx2gt37q.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/m9yu2wbeu.css';
import '../../css/d/dhyjslbee.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z_isfdciy"/><path class="el3xd7brk"/><path class="mvx2gt37q"/><g class="n52mgrb1s"><path class="m9yu2wbeu"/><path class="dhyjslbee"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-2-twotone"} {...others} />);
}

export default Component;
