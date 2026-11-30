import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lunxrgc4d.css';
import '../../css/n/nf1uo7blp.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lunxrgc4d"/><path class="nf1uo7blp"/><path class="yw227t0mb"/><path class="wd-bv-4yv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-down"} {...others} />);
}

export default Component;
