import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1g13ibya.css';
import '../../css/q/q76o1ac2q.css';
import '../../css/n/nba-v9b9x.css';
import '../../css/r/r27y7qcgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f1g13ibya"/><path class="q76o1ac2q"/><path class="nba-v9b9x"/><path class="r27y7qcgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:star-2-twotone"} {...others} />);
}

export default Component;
