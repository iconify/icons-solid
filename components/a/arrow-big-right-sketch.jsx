import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x6ptv_byv.css';
import '../../css/t/tf5wieb4w.css';
import '../../css/z/z400lsblr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="x6ptv_byv"/><path class="tf5wieb4w"/><path class="z400lsblr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-big-right-sketch"} {...others} />);
}

export default Component;
