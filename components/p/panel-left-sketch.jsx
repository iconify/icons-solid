import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k_-aedc4h.css';
import '../../css/f/fq170ub6j.css';
import '../../css/b/b8ayovb8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="k_-aedc4h"/><path class="fq170ub6j wm-k"/><path class="b8ayovb8q wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:panel-left-sketch"} {...others} />);
}

export default Component;
