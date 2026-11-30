import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j3g1yccwp.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wohw-9bms.css';
import '../../css/s/sqs9l3cdu.css';
import '../../css/u/u27_bjb5v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j3g1yccwp secondary"/><g class="dt0cm9dhy primary"><path class="wohw-9bms"/><path class="sqs9l3cdu"/><path class="u27_bjb5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:eighth-note-plus-duo"} {...others} />);
}

export default Component;
