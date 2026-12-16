import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ogko4ybpn.css';
import '../../css/c/cafarnbck.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ogko4ybpn"/><path class="cafarnbck"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:gunkly-light"} {...others} />);
}

export default Component;
