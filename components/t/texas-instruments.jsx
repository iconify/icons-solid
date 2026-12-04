import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hs92vxo9w.css';
import '../../css/w/wnmipi24t.css';
import '../../css/p/pidwm44eh.css';
import '../../css/d/dljfobc-w.css';

const viewBox = {"width":744.094,"height":275.315};
const content = `<path class="hs92vxo9w"/><path class="wnmipi24t"/><path class="pidwm44eh"/><path class="dljfobc-w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:texas-instruments"} {...others} />);
}

export default Component;
