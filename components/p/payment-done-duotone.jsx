import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l6okwdb7n.css';
import '../../css/y/yfp938qeq.css';
import '../../css/n/n9baun0jc.css';
import '../../css/o/ogms7d75c.css';
import '../../css/a/a6qpeflvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l6okwdb7n"/><path class="yfp938qeq"/><path class="n9baun0jc"/><path class="ogms7d75c"/><path class="a6qpeflvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:payment-done-duotone"} {...others} />);
}

export default Component;
