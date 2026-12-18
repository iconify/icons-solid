import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ouk9kkb5i.css';
import '../../css/k/k03x0kbwm.css';
import '../../css/t/t6pkxpb-u.css';
import '../../css/m/mxwv6ccgy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ouk9kkb5i"/><path class="k03x0kbwm"/><path class="t6pkxpb-u"/><path class="mxwv6ccgy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:grid-dashboard-circle"} {...others} />);
}

export default Component;
