import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/s5h_40b4j.css';
import '../../css/q/qfm8r9bbj.css';
import '../../css/q/qd-8opbrn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGlWEKVoje" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s5h_40b4j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qfm8r9bbj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qd-8opbrn"/></g></mask><rect mask="url(#SVGlWEKVoje)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:towel-rack-filled"} {...others} />);
}

export default Component;
