import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gmhe64bxr.css';
import '../../css/l/l8eqjnbcz.css';
import '../../css/k/kx6c2lu2i.css';
import '../../css/m/mfm4sab3l.css';
import '../../css/k/krxmjkwql.css';
import '../../css/g/gtad020pt.css';
import '../../css/i/irz288bjy.css';
import '../../css/r/rpx_k3l-f.css';
import '../../css/x/x-k7k0bqj.css';
import '../../css/g/gwohp6bok.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gmhe64bxr"/><path class="l8eqjnbcz"/><path class="kx6c2lu2i"/><path class="mfm4sab3l"/><path class="krxmjkwql"/><path class="gtad020pt"/><path class="irz288bjy"/><path class="rpx_k3l-f"/><path class="x-k7k0bqj"/><path class="gwohp6bok"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shrimp-duotone"} {...others} />);
}

export default Component;
