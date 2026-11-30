import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jpa79kean.css';
import '../../css/g/gmjz-mbjh.css';
import '../../css/r/rsqk80boi.css';
import '../../css/g/gzbhqccmp.css';
import '../../css/e/eikajebrj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG3jqcKcaD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jpa79kean"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gmjz-mbjh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rsqk80boi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gzbhqccmp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eikajebrj"/></g></mask><rect mask="url(#SVG3jqcKcaD)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:diagram-flow-horizontal-filled"} {...others} />);
}

export default Component;
