import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/z/zp-pacbhs.css';
import '../../css/u/ugel25gsm.css';
import '../../css/c/c2trswvhg.css';
import '../../css/k/k1j5ocbnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="zp-pacbhs"/><path class="ugel25gsm"/><path class="c2trswvhg"/><path class="k1j5ocbnd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shopping-bag-2"} {...others} />);
}

export default Component;
