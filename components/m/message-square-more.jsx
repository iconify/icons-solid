import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dwqt6tbtc.css';
import '../../css/h/h_stylbtq.css';
import '../../css/e/ejkqh6saj.css';
import '../../css/j/jw590ecfn.css';
import '../../css/s/seut2db9v.css';
import '../../css/f/fsjl5eb5f.css';
import '../../css/b/bpjksdbes.css';
import '../../css/w/wpme-du2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="dwqt6tbtc wm-k"/><path class="h_stylbtq wm-deco"/><path class="ejkqh6saj wm-k"/><path class="jw590ecfn wm-k"/><path class="seut2db9v wm-shadow"/><path class="fsjl5eb5f wm-shine"/><path class="bpjksdbes wm-shine"/><path class="wm-shine wpme-du2i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:message-square-more"} {...others} />);
}

export default Component;
