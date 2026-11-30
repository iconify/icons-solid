import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xd-z_7bzd.css';
import '../../css/v/vvvhvk38u.css';
import '../../css/t/tv97ghbys.css';
import '../../css/y/y1jmtfylk.css';
import '../../css/u/u0ohyebgk.css';
import '../../css/e/e2xjh4ehg.css';
import '../../css/y/yg9dkcbod.css';
import '../../css/z/zboeiybol.css';
import '../../css/i/ixdhhqg5a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGpQPM3bMv" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xd-z_7bzd"/><path class="vvvhvk38u"/></mask><mask id="SVGBXJT2dSJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tv97ghbys"/><path class="y1jmtfylk"/></mask><g mask="url(#SVGpQPM3bMv)"><path class="u0ohyebgk"/><path class="e2xjh4ehg"/><path class="yg9dkcbod"/></g><g mask="url(#SVGBXJT2dSJ)"><path class="zboeiybol"/></g><path class="ixdhhqg5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:paint-bucket-filled"} {...others} />);
}

export default Component;
