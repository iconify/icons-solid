import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/h57ty2tmc.css';
import '../../css/w/wc-mkpb2s.css';
import '../../css/s/s1lhljb_q.css';
import '../../css/z/zfiv_1bjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="h57ty2tmc"/><path class="wc-mkpb2s"/><path class="s1lhljb_q"/><path class="zfiv_1bjp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-sunny-twotone"} {...others} />);
}

export default Component;
