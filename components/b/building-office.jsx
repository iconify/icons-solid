import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/ty1m09blw.css';
import '../../css/p/p0annkkat.css';
import '../../css/s/s_uippdbk.css';
import '../../css/h/hqcq5bs0f.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/r/rib9hebnj.css';
import '../../css/f/f1u4vcbye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ty1m09blw"/><path class="p0annkkat"/><path class="s_uippdbk"/><path class="hqcq5bs0f"/><path class="tr3frx9dn"/><path class="rib9hebnj"/><path class="f1u4vcbye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:building-office"} {...others} />);
}

export default Component;
