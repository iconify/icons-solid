import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/rhoxld16y.css';
import '../../css/c/ct1bxcbac.css';
import '../../css/e/edg0x3nuq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGSrt5Mc1Z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rhoxld16y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ct1bxcbac"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="edg0x3nuq"/></g></mask><rect mask="url(#SVGSrt5Mc1Z)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-diagonal-2-filled"} {...others} />);
}

export default Component;
