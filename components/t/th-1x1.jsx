import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u3m4ybkew.css';
import '../../css/g/gx_1uobph.css';
import '../../css/w/wta-gv_fe.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="u3m4ybkew"/><path class="gx_1uobph"/><path class="wta-gv_fe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:th-1x1"} {...others} />);
}

export default Component;
