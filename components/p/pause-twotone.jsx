import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hikztag2p.css';
import '../../css/g/gcjuodbvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hikztag2p"/><path class="gcjuodbvw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pause-twotone"} {...others} />);
}

export default Component;
