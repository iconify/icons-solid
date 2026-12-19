import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gnxxtsbba.css';
import '../../css/h/hfu_veb1g.css';
import '../../css/x/xb4e38bnt.css';
import '../../css/t/t7ih5vt9o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="gnxxtsbba"/><path class="hfu_veb1g"/><path class="xb4e38bnt"/><path class="t7ih5vt9o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ethereum-eth"} {...others} />);
}

export default Component;
