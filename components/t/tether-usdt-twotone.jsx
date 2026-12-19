import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pwongsgdv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/e/e1mcklbay.css';
import '../../css/i/i52l0p9cb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="pwongsgdv"/><g class="n52mgrb1s"><path class="e1mcklbay"/><path class="i52l0p9cb"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tether-usdt-twotone"} {...others} />);
}

export default Component;
