import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/b6f3pkkga.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/x12_yobzw.css';
import '../../css/f/febui2q6m.css';
import '../../css/l/l981j0bcs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="b6f3pkkga"/><g class="n52mgrb1s"><path class="x12_yobzw"/><path class="febui2q6m"/><path class="l981j0bcs"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:iost-iost-twotone"} {...others} />);
}

export default Component;
