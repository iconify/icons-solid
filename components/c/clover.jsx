import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/spe57dsip.css';
import '../../css/r/rg0ihn97q.css';
import '../../css/i/ir1njfhdw.css';
import '../../css/g/grqb3kbjb.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="spe57dsip"/><path class="rg0ihn97q wm-shine"/><path class="ir1njfhdw wm-k"/><path class="grqb3kbjb wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:clover"} {...others} />);
}

export default Component;
