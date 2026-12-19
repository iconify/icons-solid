import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/m/mof63-x8o.css';
import '../../css/r/rzbk7jbkb.css';
import '../../css/h/hcpsc_bzt.css';
import '../../css/l/latc3xb7u.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="mof63-x8o"/></g><path class="rzbk7jbkb"/><path class="hcpsc_bzt"/><path class="latc3xb7u"/><path class="e-ycsdbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dent-dent-duotone"} {...others} />);
}

export default Component;
