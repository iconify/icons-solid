import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/clf_vznqh.css';
import '../../css/q/qp63-lb_q.css';
import '../../css/h/h6ur1-9xy.css';
import '../../css/s/sd36wnkca.css';
import '../../css/c/cp5grwbsh.css';
import '../../css/m/my_dey-lp.css';
import '../../css/d/dru-18blu.css';
import '../../css/r/rfuhysj8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="clf_vznqh"/><path class="qp63-lb_q"/><path class="h6ur1-9xy"/><path class="sd36wnkca"/></g><path class="cp5grwbsh"/><path class="my_dey-lp"/><path class="dru-18blu"/><path class="rfuhysj8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:percentage-square-duotone"} {...others} />);
}

export default Component;
