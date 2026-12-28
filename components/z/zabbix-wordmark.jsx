import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p3qs_nbnv.css';
import '../../css/a/awi98hbwa.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="p3qs_nbnv"/><path class="awi98hbwa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:zabbix-wordmark"} {...others} />);
}

export default Component;
