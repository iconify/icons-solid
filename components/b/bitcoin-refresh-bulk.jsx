import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x69dwtboc.css';
import '../../css/r/rh6bwcb3a.css';
import '../../css/o/on_-lpbrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x69dwtboc"/><path class="rh6bwcb3a"/><path class="on_-lpbrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-refresh-bulk"} {...others} />);
}

export default Component;
