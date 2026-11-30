import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zl-4hpdmo.css';
import '../../css/h/h7tqx7bfg.css';
import '../../css/g/gakqteb7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGzWXhaeHU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zl-4hpdmo"/></mask><g mask="url(#SVGzWXhaeHU)"><path class="h7tqx7bfg"/><path class="gakqteb7r"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:usb-c-port-filled"} {...others} />);
}

export default Component;
