import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/mrlnlqbyo.css';
import '../../css/z/z5ppn0vso.css';
import '../../css/t/t-ezw9csu.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGHQGAfbUZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mrlnlqbyo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z5ppn0vso"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t-ezw9csu"/></g></mask><rect mask="url(#SVGHQGAfbUZ)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:franc-filled"} {...others} />);
}

export default Component;
