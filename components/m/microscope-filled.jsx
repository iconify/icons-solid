import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/rbrbmobkz.css';
import '../../css/e/e4mo_8b_s.css';
import '../../css/t/tv4fe4zzl.css';
import '../../css/g/g0hyizb8x.css';
import '../../css/i/ilpzqptyd.css';
import '../../css/k/kuahnybwq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGtEJ73cPW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rbrbmobkz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e4mo_8b_s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tv4fe4zzl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g0hyizb8x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ilpzqptyd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kuahnybwq"/></g></mask><rect mask="url(#SVGtEJ73cPW)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:microscope-filled"} {...others} />);
}

export default Component;
