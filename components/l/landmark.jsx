import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/ma-lucclk.css';
import '../../css/q/qj_b8bcbo.css';
import '../../css/o/o3avb3byr.css';
import '../../css/v/v77-jlbwa.css';
import '../../css/c/ctzv-pjnl.css';
import '../../css/r/r3af1abja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ma-lucclk"/><path class="qj_b8bcbo"/><path class="o3avb3byr"/><path class="v77-jlbwa"/><path class="ctzv-pjnl"/><path class="r3af1abja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:landmark"} {...others} />);
}

export default Component;
