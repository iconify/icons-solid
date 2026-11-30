import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/ghnvjvb6z.css';
import '../../css/p/pwgimdb-l.css';
import '../../css/s/si73yvb1s.css';
import '../../css/m/mqr7uytzb.css';
import '../../css/d/d9fk16mcc.css';
import '../../css/n/ne_b8wtyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGF1htEdir" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ghnvjvb6z"/></mask><mask id="SVGdJzisewG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pwgimdb-l"/></mask><g mask="url(#SVGF1htEdir)"><path class="si73yvb1s"/></g><path class="mqr7uytzb"/><g mask="url(#SVGdJzisewG)"><path class="d9fk16mcc"/></g><path class="ne_b8wtyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-out-down-right-filled"} {...others} />);
}

export default Component;
