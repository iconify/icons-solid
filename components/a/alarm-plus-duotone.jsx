import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/myoj70bdr.css';
import '../../css/b/b-55uvbdp.css';
import '../../css/k/kfu89acrg.css';
import '../../css/i/ibn-7ebng.css';
import '../../css/z/z3p423zpv.css';
import '../../css/t/t0-mwc0xy.css';
import '../../css/z/zka_zabrc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="myoj70bdr"/><path class="myoj70bdr"/><path class="b-55uvbdp"/><path class="kfu89acrg"/><path class="ibn-7ebng"/><path class="z3p423zpv"/><path class="t0-mwc0xy"/><path class="zka_zabrc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:alarm-plus-duotone"} {...others} />);
}

export default Component;
