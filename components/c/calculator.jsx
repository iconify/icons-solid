import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-7a_ebed.css';
import '../../css/q/q21zgub3w.css';
import '../../css/q/qn7pz6bkk.css';
import '../../css/k/kk374qbov.css';
import '../../css/s/s-dcp7_xi.css';
import '../../css/w/wbupvgq9u.css';
import '../../css/k/kf4qsvqsb.css';
import '../../css/n/nbl8embfz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="n-7a_ebed"/><path class="q21zgub3w"/><path class="qn7pz6bkk"/><path class="kk374qbov"/><path class="s-dcp7_xi"/><path class="wbupvgq9u"/><path class="kf4qsvqsb"/><path class="nbl8embfz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calculator"} {...others} />);
}

export default Component;
