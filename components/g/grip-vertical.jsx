import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z4oedj04l.css';
import '../../css/f/ft4rgmh5n.css';
import '../../css/h/hv6kxdbgx.css';
import '../../css/c/chwc_z_sn.css';
import '../../css/c/cdf3upavl.css';
import '../../css/d/ddlm9lb_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z4oedj04l"/><path class="ft4rgmh5n"/><path class="hv6kxdbgx"/><path class="chwc_z_sn"/><path class="cdf3upavl"/><path class="ddlm9lb_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grip-vertical"} {...others} />);
}

export default Component;
