import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x9jwiybfr.css';
import '../../css/r/ric65e_yc.css';
import '../../css/j/j_mttqzzw.css';
import '../../css/o/om8wf5cbh.css';
import '../../css/v/vxn7ohb5z.css';
import '../../css/l/lasdtybzg.css';
import '../../css/l/l2cottbay.css';
import '../../css/y/yv4uhyixz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x9jwiybfr"/><path class="ric65e_yc"/><path class="j_mttqzzw"/><path class="om8wf5cbh"/><path class="vxn7ohb5z"/><path class="lasdtybzg"/><path class="l2cottbay"/><path class="yv4uhyixz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:globe-code-duotone"} {...others} />);
}

export default Component;
