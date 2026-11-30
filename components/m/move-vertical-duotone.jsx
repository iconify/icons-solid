import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dsu9tz82r.css';
import '../../css/j/jg3z3abdg.css';
import '../../css/v/vxlv_cchq.css';
import '../../css/x/x64w0obso.css';
import '../../css/s/sfje7nwev.css';
import '../../css/m/mh25sccbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dsu9tz82r"/><path class="jg3z3abdg"/><path class="vxlv_cchq"/><path class="x64w0obso"/><path class="sfje7nwev"/><path class="mh25sccbi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-vertical-duotone"} {...others} />);
}

export default Component;
