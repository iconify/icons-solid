import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pfkkm2b3i.css';
import '../../css/y/y1a4y_b3n.css';
import '../../css/q/qbniu7bfi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGu1Heeebp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pfkkm2b3i"/></mask><g mask="url(#SVGu1Heeebp)"><path class="y1a4y_b3n"/><path class="qbniu7bfi"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fan-filled"} {...others} />);
}

export default Component;
