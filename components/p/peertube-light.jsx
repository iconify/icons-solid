import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/owm-5kbqb.css';
import '../../css/u/upzbjybga.css';
import '../../css/e/efhxtem6m.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="owm-5kbqb"/><path class="upzbjybga"/><path class="efhxtem6m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:peertube-light"} {...others} />);
}

export default Component;
