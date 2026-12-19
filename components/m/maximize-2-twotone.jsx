import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/j/j3ur0kltw.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/m/mmaagwbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="j3ur0kltw"/><path class="ejisfvdhu"/><path class="mmaagwbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-2-twotone"} {...others} />);
}

export default Component;
