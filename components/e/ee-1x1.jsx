import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/ce_vt4bzx.css';
import '../../css/y/ylv8n8b8s.css';
import '../../css/m/me0wbo9yd.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ce_vt4bzx"/><path class="ylv8n8b8s"/><path class="me0wbo9yd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ee-1x1"} {...others} />);
}

export default Component;
