import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t1w44ex1n.css';
import '../../css/h/hflwysb6i.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="t1w44ex1n"/><path class="hflwysb6i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:mailcheap-dark"} {...others} />);
}

export default Component;
