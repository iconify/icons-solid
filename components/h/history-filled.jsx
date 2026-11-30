import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qj1yq8b7c.css';
import '../../css/d/dvp7pt0re.css';
import '../../css/r/rgbs3-g4c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRXfOseFS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qj1yq8b7c"/></mask><g mask="url(#SVGRXfOseFS)"><path class="dvp7pt0re"/></g><path class="rgbs3-g4c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:history-filled"} {...others} />);
}

export default Component;
