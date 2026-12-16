import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/g/g2gx4p7dy.css';
import '../../css/u/u1c170bjy.css';
import '../../css/v/vi2ew5brm.css';
import '../../css/n/nfb0kprjl.css';
import '../../css/m/mt0n3ac6v.css';
import '../../css/c/cw7qzob5o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="g2gx4p7dy wm-shadow"/><path class="u1c170bjy"/><path class="vi2ew5brm"/><path class="nfb0kprjl"/><path class="mt0n3ac6v wm-shine"/><path class="cw7qzob5o wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:flask-round"} {...others} />);
}

export default Component;
