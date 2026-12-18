import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vt4veebcv.css';
import '../../css/j/juqo79bev.css';
import '../../css/x/x0j-zbb6l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vt4veebcv"/><path class="juqo79bev"/><path class="x0j-zbb6l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-right"} {...others} />);
}

export default Component;
