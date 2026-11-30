import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pf69p7bgo.css';
import '../../css/i/ihr-8rz9p.css';
import '../../css/w/wj1sciq_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pf69p7bgo"/><path class="ihr-8rz9p"/><path class="wj1sciq_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:apple-filled"} {...others} />);
}

export default Component;
