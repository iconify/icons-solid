import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/dnqz908jw.css';
import '../../css/e/ebqdv0b7e.css';
import '../../css/j/jmx652bhe.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGCJsxZbAz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dnqz908jw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ebqdv0b7e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jmx652bhe"/></g></mask><rect mask="url(#SVGCJsxZbAz)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pilcrow-filled"} {...others} />);
}

export default Component;
