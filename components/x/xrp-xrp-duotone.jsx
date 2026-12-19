import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/nqsljf3qr.css';
import '../../css/k/kyvw66bnf.css';
import '../../css/a/auwp92bti.css';
import '../../css/j/jttc2rbhe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="nqsljf3qr"/><path class="kyvw66bnf"/></g><path class="auwp92bti"/><path class="jttc2rbhe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xrp-xrp-duotone"} {...others} />);
}

export default Component;
