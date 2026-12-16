import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bm18yo05t.css';
import '../../css/w/w38xf4xus.css';
import '../../css/u/upn7ghb7z.css';
import '../../css/n/ntj6p8bcb.css';
import '../../css/p/p3gu1bned.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="bm18yo05t"/><path class="w38xf4xus wm-k"/><path class="upn7ghb7z wm-s"/><path class="ntj6p8bcb wm-k"/><path class="p3gu1bned wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:music-off-sketch"} {...others} />);
}

export default Component;
