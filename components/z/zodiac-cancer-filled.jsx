import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/o43klu6po.css';
import '../../css/n/noboa1m5o.css';
import '../../css/u/ucwx-eb5j.css';
import '../../css/l/lf8zaq_2d.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGs6rpzLAb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o43klu6po"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="noboa1m5o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ucwx-eb5j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lf8zaq_2d"/></g></mask><rect mask="url(#SVGs6rpzLAb)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-cancer-filled"} {...others} />);
}

export default Component;
