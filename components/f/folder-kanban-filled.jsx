import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zibzhcckv.css';
import '../../css/u/ug2kpfbgi.css';
import '../../css/f/fdzkaeb7i.css';
import '../../css/p/pwffmtb4e.css';
import '../../css/k/kdhzq9elx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGWwDt3dsp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zibzhcckv"/><path class="ug2kpfbgi"/><path class="fdzkaeb7i"/></mask><g mask="url(#SVGWwDt3dsp)"><path class="pwffmtb4e"/><path class="kdhzq9elx"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-kanban-filled"} {...others} />);
}

export default Component;
