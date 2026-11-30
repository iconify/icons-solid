import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/quwja1but.css';
import '../../css/l/lh3sgcbsz.css';
import '../../css/u/u_swpfq1y.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/h/hvo1oxjrb.css';
import '../../css/f/flo2slmho.css';
import '../../css/a/a7rca48-n.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="quwja1but"/><path class="lh3sgcbsz"/><path class="u_swpfq1y"/><path class="s8-s61bjk"/><path class="hvo1oxjrb"/><path class="flo2slmho"/><path class="a7rca48-n"/><path class="sxs-rfblv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:eye-off-duotone"} {...others} />);
}

export default Component;
