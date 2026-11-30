import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/uszt9v5qa.css';
import '../../css/j/j1a2c8bwj.css';
import '../../css/d/dhjxaem7f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGSNe0netP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uszt9v5qa"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j1a2c8bwj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dhjxaem7f"/></g></mask><rect mask="url(#SVGSNe0netP)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:case-upper-filled"} {...others} />);
}

export default Component;
