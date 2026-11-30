import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qn7ca0c9o.css';
import '../../css/x/x-258nbhs.css';
import '../../css/x/xd5kflbch.css';
import '../../css/g/ger_gdbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qn7ca0c9o"/><path class="x-258nbhs"/><path class="xd5kflbch"/><path class="ger_gdbcc"/><path class="x-258nbhs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-unread-duotone"} {...others} />);
}

export default Component;
