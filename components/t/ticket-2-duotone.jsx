import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/nibgvoqqb.css';
import '../../css/s/s__mjhbco.css';
import '../../css/j/j9mlgbcgc.css';
import '../../css/c/c9orxcb7i.css';
import '../../css/q/q7ghybbfr.css';
import '../../css/j/j73sf1byl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="nibgvoqqb"/><path class="s__mjhbco"/><path class="j9mlgbcgc"/></g><path class="c9orxcb7i"/><path class="q7ghybbfr"/><path class="j73sf1byl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-2-duotone"} {...others} />);
}

export default Component;
