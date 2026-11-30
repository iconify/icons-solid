import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/py-5qbb1r.css';
import '../../css/b/b2awq0wsf.css';
import '../../css/e/ersdw8b_f.css';
import '../../css/x/xyqmkdcby.css';
import '../../css/e/enuqjidst.css';
import '../../css/t/t-6ok1jbi.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGW4MFq7IU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="py-5qbb1r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b2awq0wsf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ersdw8b_f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xyqmkdcby"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="enuqjidst"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t-6ok1jbi"/></g></mask><rect mask="url(#SVGW4MFq7IU)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:syringe-filled"} {...others} />);
}

export default Component;
