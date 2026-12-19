import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/df7vsf5qk.css';
import '../../css/w/ww86_dc_l.css';
import '../../css/c/ceb2vjk1i.css';
import '../../css/g/gpimu6nqs.css';
import '../../css/a/aq87ajb3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="df7vsf5qk"/><path class="ww86_dc_l"/><path class="ceb2vjk1i"/><path class="gpimu6nqs"/><path class="aq87ajb3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-2-outline"} {...others} />);
}

export default Component;
