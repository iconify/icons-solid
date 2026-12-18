import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ec11apb8c.css';
import '../../css/l/l71s_rb5z.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ec11apb8c"/><path class="l71s_rb5z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:komprise"} {...others} />);
}

export default Component;
