import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nlrebvbpd.css';
import '../../css/t/tp2y2rbhj.css';
import '../../css/h/h3a-npuav.css';
import '../../css/v/v9nl9ubka.css';
import '../../css/l/l0z7beb2s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG22RJee5A" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nlrebvbpd"/></mask><g mask="url(#SVG22RJee5A)"><path class="tp2y2rbhj"/><path class="h3a-npuav"/></g><path class="v9nl9ubka"/><path class="l0z7beb2s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tool-case-filled"} {...others} />);
}

export default Component;
