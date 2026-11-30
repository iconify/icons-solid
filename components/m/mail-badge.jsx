import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jhqy64-ot.css';
import '../../css/w/w-pebbcox.css';
import '../../css/g/gmmc35f2l.css';
import '../../css/j/ji96y7sxn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jhqy64-ot"/><path class="w-pebbcox"/><path class="gmmc35f2l"/><path class="ji96y7sxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-badge"} {...others} />);
}

export default Component;
