import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bfh_mub2d.css';
import '../../css/j/jlyq1fbxd.css';
import '../../css/o/o0421bb6v.css';
import '../../css/n/ntr6nk9rl.css';
import '../../css/n/nvzppsddz.css';
import '../../css/l/le70xybxq.css';
import '../../css/h/hj58pf7or.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGD0Y62beh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bfh_mub2d"/></mask><g mask="url(#SVGD0Y62beh)"><path class="jlyq1fbxd"/><path class="o0421bb6v"/><path class="ntr6nk9rl"/></g><path class="nvzppsddz"/><path class="le70xybxq"/><path class="hj58pf7or"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-closed-locked-filled"} {...others} />);
}

export default Component;
