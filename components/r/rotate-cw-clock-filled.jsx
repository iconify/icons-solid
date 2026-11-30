import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/b_dv65b8k.css';
import '../../css/i/iqm4fdcqx.css';
import '../../css/h/hc4l-jbdt.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGhMimFcxn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b_dv65b8k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iqm4fdcqx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hc4l-jbdt"/></g></mask><rect mask="url(#SVGhMimFcxn)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rotate-cw-clock-filled"} {...others} />);
}

export default Component;
