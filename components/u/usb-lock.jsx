import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vuynre3mx.css';
import '../../css/o/o7g8xfb_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vuynre3mx"/><path class="o7g8xfb_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:usb-lock"} {...others} />);
}

export default Component;
