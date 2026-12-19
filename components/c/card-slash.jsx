import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qeho_ysdu.css';
import '../../css/g/ga5v130yy.css';
import '../../css/f/f477p_a8s.css';
import '../../css/c/cmc12tznn.css';
import '../../css/r/rwo-1mbut.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qeho_ysdu"/><path class="ga5v130yy"/><path class="f477p_a8s"/><path class="cmc12tznn"/><path class="rwo-1mbut"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-slash"} {...others} />);
}

export default Component;
