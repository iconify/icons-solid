import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dc-34ybba.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/kqh7oncbm.css';
import '../../css/j/jo72pachk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dc-34ybba"/><g class="n52mgrb1s"><path class="kqh7oncbm"/><path class="jo72pachk"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:html-3-twotone"} {...others} />);
}

export default Component;
