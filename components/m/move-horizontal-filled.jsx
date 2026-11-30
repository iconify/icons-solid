import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/yisit52_x.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/s/sxdqr3bbx.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG6t02Od2l" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yisit52_x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x26a8iq1c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxdqr3bbx"/></g></mask><rect mask="url(#SVG6t02Od2l)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-horizontal-filled"} {...others} />);
}

export default Component;
