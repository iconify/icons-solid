import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/x0ne55bhk.css';
import '../../css/n/nvx7pzbbt.css';
import '../../css/a/asn6bj62l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="x0ne55bhk"/><path class="nvx7pzbbt"/><path class="asn6bj62l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export"} {...others} />);
}

export default Component;
