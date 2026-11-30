import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yv8tc2b1j.css';
import '../../css/i/i6tgaob8g.css';
import '../../css/n/n9baun0jc.css';
import '../../css/o/ogms7d75c.css';
import '../../css/l/ltw0lve4p.css';
import '../../css/s/ssxxvubxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yv8tc2b1j"/><path class="i6tgaob8g"/><path class="n9baun0jc"/><path class="ogms7d75c"/><path class="ltw0lve4p"/><path class="ssxxvubxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:credit-card-x-duotone"} {...others} />);
}

export default Component;
