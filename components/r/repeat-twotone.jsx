import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/jr3d5dl0o.css';
import '../../css/w/w49a6p4xn.css';
import '../../css/t/th9qmlkbb.css';
import '../../css/k/kfnupei0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="jr3d5dl0o"/><path class="w49a6p4xn"/></g><path class="th9qmlkbb"/><path class="kfnupei0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeat-twotone"} {...others} />);
}

export default Component;
