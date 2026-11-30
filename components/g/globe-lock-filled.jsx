import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/s0n3i2bjr.css';
import '../../css/y/yv4uhyixz.css';
import '../../css/a/aewp4ws4z.css';
import '../../css/d/dw617o57z.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGvUiGRc8o" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s0n3i2bjr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yv4uhyixz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aewp4ws4z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dw617o57z"/></g></mask><rect mask="url(#SVGvUiGRc8o)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:globe-lock-filled"} {...others} />);
}

export default Component;
