import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/l3aynsrje.css';
import '../../css/w/wgc-bccfz.css';
import '../../css/x/xv7oy2bxh.css';
import '../../css/m/m07jkvyjb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="l3aynsrje"/><path class="wgc-bccfz"/></g><path class="xv7oy2bxh"/><path class="m07jkvyjb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-duotone"} {...others} />);
}

export default Component;
