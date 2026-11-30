import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/klfut613k.css';
import '../../css/v/v5rzo7bnr.css';
import '../../css/e/eeui7s4en.css';
import '../../css/m/m53a-8v-w.css';
import '../../css/i/i00rw8f5h.css';
import '../../css/w/wp-jv374c.css';
import '../../css/q/q3e76ipot.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGboX7fbIU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="klfut613k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v5rzo7bnr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eeui7s4en"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m53a-8v-w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i00rw8f5h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wp-jv374c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q3e76ipot"/></g></mask><rect mask="url(#SVGboX7fbIU)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:train-track-filled"} {...others} />);
}

export default Component;
