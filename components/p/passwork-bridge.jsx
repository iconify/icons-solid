import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o1untr7ko.css';
import '../../css/p/pn74_ebvi.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="o1untr7ko"/><path class="pn74_ebvi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:passwork-bridge"} {...others} />);
}

export default Component;
