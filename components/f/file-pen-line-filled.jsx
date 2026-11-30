import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/evnx8lb1m.css';
import '../../css/a/a9p8q3b9l.css';
import '../../css/o/oh-y_ac-l.css';
import '../../css/p/pjrxerenr.css';
import '../../css/k/k4t0nbphb.css';
import '../../css/v/vfx-kbbzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGL8PcNbbB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="evnx8lb1m"/><path class="a9p8q3b9l"/></mask><g mask="url(#SVGL8PcNbbB)"><path class="oh-y_ac-l"/><path class="pjrxerenr"/><path class="k4t0nbphb"/></g><path class="vfx-kbbzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-pen-line-filled"} {...others} />);
}

export default Component;
