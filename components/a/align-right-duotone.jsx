import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ctlqqabod.css';
import '../../css/j/ja6bln00g.css';
import '../../css/s/svoof1-kc.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/g/gtgd75byf.css';
import '../../css/v/vzsbxy3cw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ctlqqabod"/><path class="ja6bln00g"/><path class="svoof1-kc"/><path class="t_l-p1bke"/><path class="gtgd75byf"/><path class="vzsbxy3cw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-right-duotone"} {...others} />);
}

export default Component;
