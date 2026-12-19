import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i-ygqob7a.css';
import '../../css/f/fc589fk_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i-ygqob7a"/><path class="fc589fk_k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:weight-broken"} {...others} />);
}

export default Component;
