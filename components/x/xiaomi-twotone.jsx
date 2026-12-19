import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/m/mugfzxpqv.css';
import '../../css/q/qt7x-3uss.css';
import '../../css/t/tnd0x2a1m.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="mugfzxpqv"/><path class="qt7x-3uss"/><path class="tnd0x2a1m"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xiaomi-twotone"} {...others} />);
}

export default Component;
