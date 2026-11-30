import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/v-tmo4bdx.css';
import '../../css/x/x67g_fune.css';
import '../../css/r/rxwa0m84a.css';
import '../../css/q/qiwh00bql.css';
import '../../css/a/aim0ujbji.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGr5YVxeFe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v-tmo4bdx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x67g_fune"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rxwa0m84a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qiwh00bql"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aim0ujbji"/></g></mask><rect mask="url(#SVGr5YVxeFe)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:accessibility-filled"} {...others} />);
}

export default Component;
