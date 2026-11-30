import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/t/tnqmq8-av.css';
import '../../css/i/itirgfbzt.css';
import '../../css/x/xkyami9yp.css';
import '../../css/k/kpi9r6bmm.css';
import '../../css/q/q4m0-q52f.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGqpXaZ9vv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="tnqmq8-av"/></mask><mask id="SVGjdsE1bwd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="itirgfbzt"/></mask></defs><g mask="url(#SVGjdsE1bwd)"><g mask="url(#SVGqpXaZ9vv)"><path class="xkyami9yp"/></g></g><g mask="url(#SVGjdsE1bwd)"><g mask="url(#SVGqpXaZ9vv)"><path class="kpi9r6bmm"/></g></g><path class="q4m0-q52f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:graduation-cap"} {...others} />);
}

export default Component;
