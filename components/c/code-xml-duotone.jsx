import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pp4xkbuwg.css';
import '../../css/t/tmpdpnbft.css';
import '../../css/z/zjo-au-9t.css';
import '../../css/g/gy81c_bze.css';
import '../../css/s/sxdqr3bbx.css';
import '../../css/e/e4h2q8xzs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pp4xkbuwg"/><path class="tmpdpnbft"/><path class="zjo-au-9t"/><path class="gy81c_bze"/><path class="sxdqr3bbx"/><path class="e4h2q8xzs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:code-xml-duotone"} {...others} />);
}

export default Component;
