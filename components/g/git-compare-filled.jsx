import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/m/mcc6f7brl.css';
import '../../css/y/yqxqmbb6b.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGI5YWaekm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n73pbuwgr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z1_2f3d9v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mcc6f7brl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yqxqmbb6b"/></g></mask><rect mask="url(#SVGI5YWaekm)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-compare-filled"} {...others} />);
}

export default Component;
