import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fs_wa9tld.css';
import '../../css/g/g60wc2s7n.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="fs_wa9tld"/><path class="g60wc2s7n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nato-1x1"} {...others} />);
}

export default Component;
