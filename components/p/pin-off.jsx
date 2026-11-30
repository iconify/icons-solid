import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c438ceftc.css';
import '../../css/w/wveor6bwl.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/x/xb1v5rxjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c438ceftc"/><path class="wveor6bwl"/><path class="sxs-rfblv"/><path class="xb1v5rxjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pin-off"} {...others} />);
}

export default Component;
