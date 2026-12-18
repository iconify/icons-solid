import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wqdgeacvo.css';
import '../../css/l/lr-fv993b.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wqdgeacvo"/><path class="lr-fv993b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:webssh-dark"} {...others} />);
}

export default Component;
