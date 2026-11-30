import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/stz216bml.css';
import '../../css/x/x6pq6gb9i.css';
import '../../css/d/d3_-5tbno.css';
import '../../css/m/m4cn4t9np.css';
import '../../css/k/k8pwn6lid.css';
import '../../css/q/qccyb1bcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGo9TAIdjc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="stz216bml"/></mask><g mask="url(#SVGo9TAIdjc)"><path class="x6pq6gb9i"/><path class="d3_-5tbno"/></g><path class="m4cn4t9np"/><path class="k8pwn6lid"/><path class="qccyb1bcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-open-filled"} {...others} />);
}

export default Component;
