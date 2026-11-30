import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dcsfg3_0h.css';
import '../../css/n/nm7_lzbzu.css';
import '../../css/s/shauc7bcc.css';
import '../../css/t/thewtbbsb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGOFOWsd3s" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dcsfg3_0h"/></mask><g mask="url(#SVGOFOWsd3s)"><path class="nm7_lzbzu"/><path class="shauc7bcc"/></g><path class="thewtbbsb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:houses-filled"} {...others} />);
}

export default Component;
