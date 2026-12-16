import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nany9eb4e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dn6qiug1s.css';
import '../../css/m/muj2tpaxx.css';
import '../../css/k/kqlroyken.css';
import '../../css/p/p1ze6bcli.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nany9eb4e secondary"/><g class="dt0cm9dhy primary"><path class="dn6qiug1s"/><path class="muj2tpaxx"/><path class="kqlroyken"/><path class="p1ze6bcli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:smartphone-lock-duo"} {...others} />);
}

export default Component;
