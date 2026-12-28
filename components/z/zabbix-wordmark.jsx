import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vq0ezxl8x.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="vq0ezxl8x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon-plain:zabbix-wordmark"} {...others} />);
}

export default Component;
