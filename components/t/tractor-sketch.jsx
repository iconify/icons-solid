import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/cw60nqfkw.css';
import '../../css/b/bqtaa_a1v.css';
import '../../css/x/xotjt4big.css';
import '../../css/r/r1i6qj3yh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="cw60nqfkw"/><path class="bqtaa_a1v wm-k"/><path class="wm-k xotjt4big"/><path class="r1i6qj3yh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tractor-sketch"} {...others} />);
}

export default Component;
