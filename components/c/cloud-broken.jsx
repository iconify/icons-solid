import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/s1lhljb_q.css';
import '../../css/z/z5t_ofjhr.css';
import '../../css/x/xx24mobxp.css';
import '../../css/a/a6ffklbua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="s1lhljb_q"/><path class="z5t_ofjhr"/><path class="xx24mobxp"/><path class="a6ffklbua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-broken"} {...others} />);
}

export default Component;
