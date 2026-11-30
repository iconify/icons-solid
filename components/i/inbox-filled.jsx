import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w_x22ccyh.css';
import '../../css/d/d9qp1ybrp.css';
import '../../css/u/u_tfvfbkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGgxpmPcxR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w_x22ccyh"/></mask><g mask="url(#SVGgxpmPcxR)"><path class="d9qp1ybrp"/><path class="u_tfvfbkf"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:inbox-filled"} {...others} />);
}

export default Component;
