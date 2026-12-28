import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gpj0-jbei.css';
import '../../css/p/p6lp08b6k.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="gpj0-jbei"/><path class="p6lp08b6k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:zabbix"} {...others} />);
}

export default Component;
