import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fl91mqm2s.css';
import '../../css/m/mvntw81aw.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="fl91mqm2s"/><path class="mvntw81aw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:mailcheap-light"} {...others} />);
}

export default Component;
