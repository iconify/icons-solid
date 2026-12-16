import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a8ou4_b4k.css';
import '../../css/j/j1vdambka.css';
import '../../css/z/z2okalj3g.css';
import '../../css/f/fojf3tbgd.css';
import '../../css/l/ll264sl0c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="a8ou4_b4k"/><path class="j1vdambka wm-k"/><path class="wm-k z2okalj3g"/><path class="fojf3tbgd wm-a"/><path class="ll264sl0c wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cauldron-sketch"} {...others} />);
}

export default Component;
