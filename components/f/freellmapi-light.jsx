import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l3p_x4b3s.css';
import '../../css/v/vl_ixubzq.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="l3p_x4b3s"/><path class="vl_ixubzq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:freellmapi-light"} {...others} />);
}

export default Component;
