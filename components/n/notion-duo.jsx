import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d7wrkytyw.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vg7no3btu.css';
import '../../css/a/avoadbc2z.css';
import '../../css/d/dsojh_b0n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d7wrkytyw secondary"/><g class="dt0cm9dhy primary"><path class="vg7no3btu"/><path class="avoadbc2z"/><path class="dsojh_b0n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:notion-duo"} {...others} />);
}

export default Component;
