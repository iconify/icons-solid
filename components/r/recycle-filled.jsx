import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/a4t7s-cpr.css';
import '../../css/a/axn66gbrw.css';
import '../../css/t/tjohkkb-y.css';
import '../../css/t/tjrc_ub1r.css';
import '../../css/p/pyfp5oixy.css';
import '../../css/v/v3wixe-qb.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGQSHKTdXn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a4t7s-cpr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="axn66gbrw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tjohkkb-y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tjrc_ub1r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pyfp5oixy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v3wixe-qb"/></g></mask><rect mask="url(#SVGQSHKTdXn)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:recycle-filled"} {...others} />);
}

export default Component;
