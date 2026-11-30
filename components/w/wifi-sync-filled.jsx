import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/e/egej_q5iz.css';
import '../../css/p/pi1z6k57y.css';
import '../../css/j/jho8_yo2k.css';
import '../../css/u/uey5mlo9x.css';
import '../../css/a/a0r7nb1bx.css';
import '../../css/o/o8wseql3r.css';
import '../../css/i/ilhxpuarf.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGfi6wWdaG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="egej_q5iz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pi1z6k57y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jho8_yo2k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uey5mlo9x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a0r7nb1bx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o8wseql3r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ilhxpuarf"/></g></mask><rect mask="url(#SVGfi6wWdaG)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wifi-sync-filled"} {...others} />);
}

export default Component;
