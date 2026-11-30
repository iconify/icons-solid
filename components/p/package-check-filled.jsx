import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zo9a0n59x.css';
import '../../css/s/s1u9s5b9w.css';
import '../../css/v/vaq4ulb2p.css';
import '../../css/e/e5z2_w3jx.css';
import '../../css/a/a6qpeflvy.css';
import '../../css/n/n4cavdrlx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRmyaRb7U" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zo9a0n59x"/><path class="s1u9s5b9w"/><path class="vaq4ulb2p"/></mask><g mask="url(#SVGRmyaRb7U)"><path class="e5z2_w3jx"/></g><path class="a6qpeflvy"/><path class="n4cavdrlx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-check-filled"} {...others} />);
}

export default Component;
