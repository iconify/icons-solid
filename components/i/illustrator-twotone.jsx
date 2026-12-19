import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/finqymbdi.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/v/vxq3c6_9r.css';
import '../../css/b/baf2r5v9s.css';
import '../../css/v/v3ugaebll.css';
import '../../css/l/l1-l_eocu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="finqymbdi"/><g class="n52mgrb1s"><path class="vxq3c6_9r"/><path class="baf2r5v9s"/><path class="v3ugaebll"/><path class="l1-l_eocu"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:illustrator-twotone"} {...others} />);
}

export default Component;
