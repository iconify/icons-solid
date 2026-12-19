import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/p/pt6eikbjg.css';
import '../../css/l/lrp0lacld.css';
import '../../css/j/j95mdjblc.css';
import '../../css/t/tlsqrsb7w.css';
import '../../css/w/wct289fmd.css';
import '../../css/j/jfqrfsbys.css';
import '../../css/w/wxxwbnbty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a_3o88bxn"/><path class="pt6eikbjg"/><path class="lrp0lacld"/><path class="j95mdjblc"/></g><path class="tlsqrsb7w"/><path class="wct289fmd"/><path class="jfqrfsbys"/><path class="wxxwbnbty"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-duotone"} {...others} />);
}

export default Component;
