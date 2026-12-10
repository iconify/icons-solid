import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/te3mrtbqd.css';
import '../../css/h/hwdf0xbce.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="te3mrtbqd"/><path class="hwdf0xbce"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:molcajete-light"} {...others} />);
}

export default Component;
