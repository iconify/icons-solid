import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/a4mvd_x-x.css';
import '../../css/o/o9o482bgl.css';
import '../../css/c/cfd43lbgp.css';
import '../../css/r/r182r524c.css';
import '../../css/y/ydrs0ob2l.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGgvetHcAe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a4mvd_x-x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o9o482bgl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cfd43lbgp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r182r524c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ydrs0ob2l"/></g></mask><rect mask="url(#SVGgvetHcAe)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:waves-ladder-filled"} {...others} />);
}

export default Component;
