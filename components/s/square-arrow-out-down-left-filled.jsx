import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/q71bc4b5k.css';
import '../../css/i/it21j7dwz.css';
import '../../css/t/t-dw_rbep.css';
import '../../css/y/yjl3e3ymu.css';
import '../../css/j/jmro34w7e.css';
import '../../css/f/fsv7g_bbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGvDmtNzMD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="q71bc4b5k"/></mask><mask id="SVGAFYC2h0Q" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="it21j7dwz"/></mask><g mask="url(#SVGvDmtNzMD)"><path class="t-dw_rbep"/></g><path class="yjl3e3ymu"/><g mask="url(#SVGAFYC2h0Q)"><path class="jmro34w7e"/></g><path class="fsv7g_bbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-out-down-left-filled"} {...others} />);
}

export default Component;
