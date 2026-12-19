import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/q/qp63-lb_q.css';
import '../../css/h/h6ur1-9xy.css';
import '../../css/s/sd36wnkca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="qp63-lb_q"/><path class="h6ur1-9xy"/><path class="sd36wnkca"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:percentage-square-bulk"} {...others} />);
}

export default Component;
