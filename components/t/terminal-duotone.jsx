import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xswqpvxaz.css';
import '../../css/w/w4tp09bko.css';
import '../../css/q/q5uxk04qw.css';
import '../../css/l/lg-ipj_cp.css';
import '../../css/o/o6g7sgsdg.css';
import '../../css/f/f5073eb4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xswqpvxaz"/><path class="w4tp09bko"/><path class="q5uxk04qw"/></g><path class="lg-ipj_cp"/><path class="o6g7sgsdg"/><path class="f5073eb4m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:terminal-duotone"} {...others} />);
}

export default Component;
