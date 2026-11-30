import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/yd94jieve.css';
import '../../css/x/x7hybsbzp.css';
import '../../css/i/im1fx6b4r.css';
import '../../css/d/dy_0xhbar.css';
import '../../css/o/o6vp3_bfq.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGhol9zckb" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="yd94jieve"/></mask></defs><g mask="url(#SVGhol9zckb)" transform="translate(-.664 -.664)scale(1.083)"><path class="x7hybsbzp"/></g><g mask="url(#SVGhol9zckb)" transform="translate(-.664 -.664)scale(1.083)"><path class="im1fx6b4r"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="dy_0xhbar"/><path transform="translate(-.664 -.664)scale(1.083)" class="o6vp3_bfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:wheelchair"} {...others} />);
}

export default Component;
