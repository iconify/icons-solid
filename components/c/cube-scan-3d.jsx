import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/j/jra3ukctg.css';
import '../../css/x/xyspd-b5f.css';
import '../../css/v/v6-1z05qy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cqm35ob4n"/><path class="jra3ukctg"/><path class="xyspd-b5f"/><path class="v6-1z05qy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cube-scan-3d"} {...others} />);
}

export default Component;
