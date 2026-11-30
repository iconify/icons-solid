import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/ugiqjyv1h.css';
import '../../css/k/k2pjhkbse.css';
import '../../css/q/q10ylibvq.css';
import '../../css/l/ldyya2-mi.css';
import '../../css/q/qesonrhoc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGbnuYZ8NH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ugiqjyv1h"/></mask><mask id="SVGALjUYbZF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="k2pjhkbse"/></mask><g mask="url(#SVGbnuYZ8NH)"><path class="q10ylibvq"/><path class="ldyya2-mi"/></g><g mask="url(#SVGALjUYbZF)"><path class="qesonrhoc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:handbag-filled"} {...others} />);
}

export default Component;
