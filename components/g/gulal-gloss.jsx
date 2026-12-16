import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/a8feh_b6m.css';
import '../../css/k/kgzu430_b.css';
import '../../css/s/skd224u1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="a8feh_b6m wm-k"/><path class="kgzu430_b wm-a"/><path class="skd224u1i wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:gulal-gloss"} {...others} />);
}

export default Component;
