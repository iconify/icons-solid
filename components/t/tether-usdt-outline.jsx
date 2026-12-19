import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pi1pp8qmt.css';
import '../../css/h/h7d_fxb5i.css';
import '../../css/a/a5xt1fbnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pi1pp8qmt"/><path class="h7d_fxb5i"/><path class="a5xt1fbnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tether-usdt-outline"} {...others} />);
}

export default Component;
