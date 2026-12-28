import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/blavdtbzt.css';
import '../../css/i/i0tkhmkwi.css';
import '../../css/t/tuzxrac2s.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="blavdtbzt"/><path class="i0tkhmkwi"/><path class="tuzxrac2s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nr-1x1"} {...others} />);
}

export default Component;
