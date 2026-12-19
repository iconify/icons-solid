import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/ppaooxbgt.css';
import '../../css/p/pvqwkqy5w.css';
import '../../css/t/t9ihiokob.css';
import '../../css/v/vcspr3g5l.css';
import '../../css/r/r_03r-bae.css';
import '../../css/p/p8mmfjb4i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ppaooxbgt"/><path class="pvqwkqy5w"/><path class="t9ihiokob"/></g><path class="vcspr3g5l"/><path class="r_03r-bae"/><path class="p8mmfjb4i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical-duotone"} {...others} />);
}

export default Component;
