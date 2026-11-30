import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lmza1_bcl.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/k/kwae5ibdc.css';
import '../../css/o/o_38gdcug.css';
import '../../css/l/lb4i11bnq.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lmza1_bcl"/><path class="a8cyhwbdj"/><path class="kwae5ibdc"/><path class="o_38gdcug"/><path class="lb4i11bnq"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-arrow-right-duotone"} {...others} />);
}

export default Component;
