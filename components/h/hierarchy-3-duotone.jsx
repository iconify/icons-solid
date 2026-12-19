import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ub2fljlmr.css';
import '../../css/q/qhgiq31ly.css';
import '../../css/b/bbyto-bgd.css';
import '../../css/p/pmx-z4zmm.css';
import '../../css/l/lc5gjj4xs.css';
import '../../css/q/qbb3rhtgl.css';
import '../../css/e/ev96y9b2o.css';
import '../../css/a/an2eodfmn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ub2fljlmr"/><path class="qhgiq31ly"/><path class="bbyto-bgd"/><path class="pmx-z4zmm"/></g><path class="lc5gjj4xs"/><path class="qbb3rhtgl"/><path class="ev96y9b2o"/><path class="an2eodfmn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-3-duotone"} {...others} />);
}

export default Component;
