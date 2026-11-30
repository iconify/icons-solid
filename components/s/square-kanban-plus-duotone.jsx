import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wn3hrnv1u.css';
import '../../css/h/hgjyjobhk.css';
import '../../css/o/ojgzq0kcc.css';
import '../../css/o/okp7pp4nk.css';
import '../../css/x/xvppc9blj.css';
import '../../css/d/dqsxfmbxy.css';
import '../../css/g/gdp2g7buv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wn3hrnv1u"/><path class="hgjyjobhk"/><path class="ojgzq0kcc"/><path class="okp7pp4nk"/><path class="xvppc9blj"/><path class="dqsxfmbxy"/><path class="gdp2g7buv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-kanban-plus-duotone"} {...others} />);
}

export default Component;
