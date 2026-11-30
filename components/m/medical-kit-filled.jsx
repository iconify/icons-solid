import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/e67-jip3p.css';
import '../../css/z/ze30604nc.css';
import '../../css/c/cl_qqvbvh.css';
import '../../css/z/zcofxxqsk.css';
import '../../css/j/j9xcj-jwz.css';
import '../../css/v/veojbacef.css';
import '../../css/p/p3g_bpgii.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGGGU0VcbD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="e67-jip3p"/><path class="ze30604nc"/><path class="cl_qqvbvh"/><path class="zcofxxqsk"/></mask><g mask="url(#SVGGGU0VcbD)"><path class="j9xcj-jwz"/><path class="veojbacef"/></g><path class="p3g_bpgii"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:medical-kit-filled"} {...others} />);
}

export default Component;
