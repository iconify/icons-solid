import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jnbtenbjy.css';
import '../../css/j/j0s_wybms.css';
import '../../css/j/jken4u-vt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGstxdweFw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jnbtenbjy"/></mask><g mask="url(#SVGstxdweFw)"><path class="j0s_wybms"/><path class="jken4u-vt"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bolt-filled"} {...others} />);
}

export default Component;
