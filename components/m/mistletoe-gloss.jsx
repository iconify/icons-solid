import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/r/rojbaqn0p.css';
import '../../css/e/e7739bzat.css';
import '../../css/g/gxm4p-ukq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="rojbaqn0p wm-k"/><path class="e7739bzat wm-k"/><path class="gxm4p-ukq wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mistletoe-gloss"} {...others} />);
}

export default Component;
