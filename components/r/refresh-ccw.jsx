import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tu1vc7bfc.css';
import '../../css/y/yyswytbkd.css';
import '../../css/b/bqih12bwn.css';
import '../../css/q/qb_upbbvc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tu1vc7bfc"/><path class="yyswytbkd"/><path class="bqih12bwn"/><path class="qb_upbbvc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:refresh-ccw"} {...others} />);
}

export default Component;
