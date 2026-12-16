import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dvjn2sbvt.css';
import '../../css/t/tk4fu5bkl.css';
import '../../css/j/j2dcn5b9q.css';
import '../../css/g/glqecgq_h.css';
import '../../css/a/a6xjm5bpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="dvjn2sbvt wm-k"/><path class="tk4fu5bkl wm-a"/><path class="j2dcn5b9q wm-shadow"/><path class="glqecgq_h wm-k"/><path class="a6xjm5bpz wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ham-engrave"} {...others} />);
}

export default Component;
