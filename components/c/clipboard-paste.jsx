import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/s/s_eu385au.css';
import '../../css/r/rduhr6b1h.css';
import '../../css/l/l06k09nqd.css';
import '../../css/t/tulicpp7f.css';
import '../../css/f/ft0-ekbij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGX9vCAb6i" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="s_eu385au"/></mask></defs><g mask="url(#SVGX9vCAb6i)"><path class="rduhr6b1h"/></g><path class="l06k09nqd"/><path class="tulicpp7f"/><path class="ft0-ekbij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clipboard-paste"} {...others} />);
}

export default Component;
