import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/g0fgzpn-f.css';
import '../../css/i/isz5v1bsy.css';
import '../../css/g/g77gbabdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG6XADAbiy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="g0fgzpn-f"/></mask><g mask="url(#SVG6XADAbiy)"><path class="isz5v1bsy"/><path class="g77gbabdu"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:toggle-off-filled"} {...others} />);
}

export default Component;
