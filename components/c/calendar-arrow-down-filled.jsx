import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qqb4oqo7s.css';
import '../../css/l/lwvlbx_qh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qqb4oqo7s"/><path class="lwvlbx_qh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:calendar-arrow-down-filled"} {...others} />);
}

export default Component;
