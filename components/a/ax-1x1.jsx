import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/svjwwdb4x.css';
import '../../css/i/ihqfj4mfn.css';
import '../../css/o/ohs7m0bqf.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="svjwwdb4x"/><path class="ihqfj4mfn"/><path class="ohs7m0bqf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ax-1x1"} {...others} />);
}

export default Component;
