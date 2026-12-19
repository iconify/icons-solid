import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dx91_kbot.css';
import '../../css/l/lyu6bggkx.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tmxsr7y-b.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/r/rx479abtn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dx91_kbot"/><path class="lyu6bggkx"/><g class="n52mgrb1s"><path class="tmxsr7y-b"/><path class="cqm35ob4n"/><path class="rx479abtn"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-cube-scan-twotone"} {...others} />);
}

export default Component;
