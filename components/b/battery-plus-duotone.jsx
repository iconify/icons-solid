import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ip_w9gb5l.css';
import '../../css/c/c1si20bso.css';
import '../../css/k/kgugacbda.css';
import '../../css/m/mhemkvj0k.css';
import '../../css/p/p8yct170k.css';
import '../../css/q/qbd7gs0lw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ip_w9gb5l"/><path class="c1si20bso"/><path class="kgugacbda"/><path class="mhemkvj0k"/><path class="p8yct170k"/><path class="qbd7gs0lw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:battery-plus-duotone"} {...others} />);
}

export default Component;
