import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/hqu8-q-5e.css';
import '../../css/t/t9kqbuleo.css';
import '../../css/g/g2p51kbaw.css';
import '../../css/t/th_-hsbei.css';
import '../../css/w/wvee1b7zr.css';
import '../../css/q/q6cn95b-h.css';
import '../../css/d/d924_gv1g.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDvp4ddyn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hqu8-q-5e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t9kqbuleo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g2p51kbaw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="th_-hsbei"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wvee1b7zr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q6cn95b-h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d924_gv1g"/></g></mask><rect mask="url(#SVGDvp4ddyn)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:blinds-filled"} {...others} />);
}

export default Component;
