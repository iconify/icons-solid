import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/clf_vznqh.css';
import '../../css/y/ysjgtmb0k.css';
import '../../css/j/jvt9_wbgv.css';
import '../../css/q/qco6v38fr.css';
import '../../css/w/w1t06vbzl.css';
import '../../css/v/v2nmbtdke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="clf_vznqh"/><path class="ysjgtmb0k"/><path class="jvt9_wbgv"/></g><path class="qco6v38fr"/><path class="w1t06vbzl"/><path class="v2nmbtdke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:frame-duotone"} {...others} />);
}

export default Component;
