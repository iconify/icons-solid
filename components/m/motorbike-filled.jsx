import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/ykodqt39m.css';
import '../../css/x/x0fr7mojt.css';
import '../../css/i/ijbqc6bps.css';
import '../../css/r/rz_fjsbrj.css';
import '../../css/a/akpa90bnu.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGLz6OFdZB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ykodqt39m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x0fr7mojt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ijbqc6bps"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rz_fjsbrj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="akpa90bnu"/></g></mask><rect mask="url(#SVGLz6OFdZB)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:motorbike-filled"} {...others} />);
}

export default Component;
