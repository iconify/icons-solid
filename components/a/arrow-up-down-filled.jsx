import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/lunxrgc4d.css';
import '../../css/n/nf1uo7blp.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGVWQUneHz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lunxrgc4d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nf1uo7blp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yw227t0mb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wd-bv-4yv"/></g></mask><rect mask="url(#SVGVWQUneHz)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-down-filled"} {...others} />);
}

export default Component;
