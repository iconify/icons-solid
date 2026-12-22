import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hx8b6tymd.css';
import '../../css/g/gws1ttb1k.css';
import '../../css/i/icj2mem8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hx8b6tymd"/><path class="gws1ttb1k"/><path class="icj2mem8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:sixteenth-notes-duotone"} {...others} />);
}

export default Component;
