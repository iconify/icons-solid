import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pfuc8x-4y.css';
import '../../css/y/ybdv5pk5z.css';
import '../../css/x/xv_prcb9p.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="pfuc8x-4y"/><path class="ybdv5pk5z"/><path class="xv_prcb9p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:gluetun-dark"} {...others} />);
}

export default Component;
