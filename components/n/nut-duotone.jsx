import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z_3i-gbzv.css';
import '../../css/t/tgbtofu1g.css';
import '../../css/l/lzyk5cbht.css';
import '../../css/k/kg90764oa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z_3i-gbzv"/><path class="tgbtofu1g"/><path class="lzyk5cbht"/><path class="tgbtofu1g"/><path class="kg90764oa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nut-duotone"} {...others} />);
}

export default Component;
