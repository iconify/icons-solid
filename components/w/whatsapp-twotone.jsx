import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/h/h75y8_bbm.css';
import '../../css/v/v5hkj2b6o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="h75y8_bbm"/><path class="v5hkj2b6o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:whatsapp-twotone"} {...others} />);
}

export default Component;
