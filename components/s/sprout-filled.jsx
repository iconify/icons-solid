import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/lxkmeq_gl.css';
import '../../css/k/ka2-w6b5h.css';
import '../../css/q/qik8460ao.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG26zq3VNK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lxkmeq_gl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ka2-w6b5h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qik8460ao"/></g></mask><rect mask="url(#SVG26zq3VNK)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sprout-filled"} {...others} />);
}

export default Component;
