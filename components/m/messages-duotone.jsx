import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/sw3u77b9v.css';
import '../../css/c/c9wfd5j8z.css';
import '../../css/v/vpale2boj.css';
import '../../css/s/sojaubb9l.css';
import '../../css/g/g7tjr3bjw.css';
import '../../css/q/qe0d0jbqj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="sw3u77b9v"/><path class="c9wfd5j8z"/><path class="vpale2boj"/></g><path class="sojaubb9l"/><path class="g7tjr3bjw"/><path class="qe0d0jbqj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-duotone"} {...others} />);
}

export default Component;
