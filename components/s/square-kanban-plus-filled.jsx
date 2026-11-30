import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/oiz56qbex.css';
import '../../css/x/xyj_mb86s.css';
import '../../css/x/xxymef-7v.css';
import '../../css/i/i0gpthqcv.css';
import '../../css/o/ojgzq0kcc.css';
import '../../css/o/okp7pp4nk.css';
import '../../css/d/dqsxfmbxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGz6JCNcGg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oiz56qbex"/><path class="xyj_mb86s"/><path class="xxymef-7v"/></mask><g mask="url(#SVGz6JCNcGg)"><path class="i0gpthqcv"/></g><path class="ojgzq0kcc"/><path class="okp7pp4nk"/><path class="dqsxfmbxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-kanban-plus-filled"} {...others} />);
}

export default Component;
