import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/i/iycy6gbqg.css';
import '../../css/v/vcffejc0p.css';
import '../../css/k/kbb09wybt.css';
import '../../css/u/ujja4bbjr.css';
import '../../css/i/i8j6pvbhv.css';
import '../../css/m/mx48u2zap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="iycy6gbqg"/><path class="vcffejc0p"/><path class="kbb09wybt"/></g><path class="ujja4bbjr"/><path class="i8j6pvbhv"/><path class="mx48u2zap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:level-duotone"} {...others} />);
}

export default Component;
