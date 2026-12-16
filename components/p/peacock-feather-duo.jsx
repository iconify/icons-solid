import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vykxj6bwf.css';
import '../../css/v/vaa23ioqr.css';
import '../../css/w/wsx20z6rm.css';
import '../../css/y/yie2e4brs.css';
import '../../css/n/nda-6ybve.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vykxj6bwf wm-k"/><path class="vaa23ioqr wm-a"/><path class="wm-k wsx20z6rm"/><path class="wm-a yie2e4brs"/><path class="nda-6ybve wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:peacock-feather-duo"} {...others} />);
}

export default Component;
