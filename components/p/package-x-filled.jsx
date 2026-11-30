import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zo9a0n59x.css';
import '../../css/s/s1u9s5b9w.css';
import '../../css/v/vaq4ulb2p.css';
import '../../css/h/hd6mphn6n.css';
import '../../css/l/ltw0lve4p.css';
import '../../css/n/n97hr410y.css';
import '../../css/z/zk3wesshb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRmyaRb7U" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zo9a0n59x"/><path class="s1u9s5b9w"/><path class="vaq4ulb2p"/></mask><g mask="url(#SVGRmyaRb7U)"><path class="hd6mphn6n"/></g><path class="ltw0lve4p"/><path class="n97hr410y"/><path class="zk3wesshb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-x-filled"} {...others} />);
}

export default Component;
