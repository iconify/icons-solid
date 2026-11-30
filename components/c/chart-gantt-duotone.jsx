import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pt2dafb8h.css';
import '../../css/c/cl9i8uiab.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/l/lsd_cabec.css';
import '../../css/e/e1ir8zbep.css';
import '../../css/c/c523ogurv.css';
import '../../css/v/vajax-0mf.css';
import '../../css/z/zzkl9_5_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pt2dafb8h"/><path class="cl9i8uiab"/><path class="w7ev3oimy"/><path class="lsd_cabec"/><path class="e1ir8zbep"/><path class="c523ogurv"/><path class="vajax-0mf"/><path class="zzkl9_5_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-gantt-duotone"} {...others} />);
}

export default Component;
