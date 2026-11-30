import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/ms_pyhbht.css';
import '../../css/y/yhtsec-5q.css';
import '../../css/g/gcj3mbb0a.css';
import '../../css/t/t3w8yqyck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ms_pyhbht"/><path class="yhtsec-5q"/><path class="gcj3mbb0a"/><path class="t3w8yqyck"/><path class="ms_pyhbht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:save-all-duotone"} {...others} />);
}

export default Component;
