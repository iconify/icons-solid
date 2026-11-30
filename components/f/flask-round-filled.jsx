import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/f11r3ccgu.css';
import '../../css/f/fm4wyijns.css';
import '../../css/p/p0mxnlb6e.css';
import '../../css/t/tdkluy51h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGVg6cseWg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="f11r3ccgu"/></mask><g mask="url(#SVGVg6cseWg)"><path class="fm4wyijns"/></g><path class="p0mxnlb6e"/><path class="tdkluy51h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flask-round-filled"} {...others} />);
}

export default Component;
