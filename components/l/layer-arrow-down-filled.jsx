import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/ewdgs2bba.css';
import '../../css/n/ntmtwlb8d.css';
import '../../css/x/x_j-n9s-p.css';
import '../../css/t/t9ia5kx4y.css';
import '../../css/q/qcbrocznm.css';
import '../../css/i/isxp65bzc.css';
import '../../css/v/v_dh6mo2s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGBHT8zeyk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ewdgs2bba"/></mask><mask id="SVGi9gKcbch" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ntmtwlb8d"/></mask><g mask="url(#SVGBHT8zeyk)"><path class="x_j-n9s-p"/></g><g mask="url(#SVGi9gKcbch)"><path class="t9ia5kx4y"/></g><path class="qcbrocznm"/><path class="isxp65bzc"/><path class="v_dh6mo2s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layer-arrow-down-filled"} {...others} />);
}

export default Component;
