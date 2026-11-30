import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y_39vxj-i.css';
import '../../css/q/q7wdoq1mh.css';
import '../../css/w/waoq5j9db.css';
import '../../css/h/hplyvw25f.css';
import '../../css/l/lunxrgc4d.css';
import '../../css/n/nf1uo7blp.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y_39vxj-i"/><path class="q7wdoq1mh"/><path class="waoq5j9db"/><path class="hplyvw25f"/><path class="lunxrgc4d"/><path class="nf1uo7blp"/><path class="yw227t0mb"/><path class="wd-bv-4yv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-down-duotone"} {...others} />);
}

export default Component;
