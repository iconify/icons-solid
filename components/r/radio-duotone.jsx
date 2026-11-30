import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/sdsuvnbqp.css';
import '../../css/w/wt5g5fx9r.css';
import '../../css/o/oscfbdt-k.css';
import '../../css/b/b97zolbna.css';
import '../../css/w/wzbtc512b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="sdsuvnbqp"/><path class="wt5g5fx9r"/><path class="oscfbdt-k"/><path class="b97zolbna"/><path class="wzbtc512b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:radio-duotone"} {...others} />);
}

export default Component;
