import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bas_ajg7d.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hj1hlwbdw.css';
import '../../css/l/ltsioszan.css';
import '../../css/h/h0lwinyjc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bas_ajg7d secondary"/><g class="dt0cm9dhy primary"><path class="hj1hlwbdw"/><path class="ltsioszan"/><path class="h0lwinyjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:xbox-duo"} {...others} />);
}

export default Component;
