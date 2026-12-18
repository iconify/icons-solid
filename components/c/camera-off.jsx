import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/momtzlu5j.css';
import '../../css/j/jhwmj9bvh.css';
import '../../css/w/w_x9lfjei.css';
import '../../css/r/r3tzqv7sv.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="momtzlu5j"/><path class="jhwmj9bvh"/><path class="w_x9lfjei"/><path class="r3tzqv7sv"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:camera-off"} {...others} />);
}

export default Component;
