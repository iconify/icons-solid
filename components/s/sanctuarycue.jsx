import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vpjbdsbmo.css';
import '../../css/p/pfyzebb1q.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="vpjbdsbmo"/><path class="pfyzebb1q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:sanctuarycue"} {...others} />);
}

export default Component;
