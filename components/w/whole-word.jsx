import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wl-f-hbpm.css';
import '../../css/m/mind-hbwn.css';
import '../../css/h/hjgk4ab2a.css';
import '../../css/k/k3ikkcd8a.css';
import '../../css/l/l2tr5mmvu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wl-f-hbpm"/><path class="mind-hbwn"/><path class="hjgk4ab2a"/><path class="k3ikkcd8a"/><path class="l2tr5mmvu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:whole-word"} {...others} />);
}

export default Component;
