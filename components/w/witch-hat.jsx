import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z88556bhf.css';
import '../../css/f/fsktyl_0t.css';
import '../../css/v/va7ib8her.css';
import '../../css/f/frx9hsrjd.css';
import '../../css/i/ihcg583dh.css';
import '../../css/r/r2b6r36-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="z88556bhf"/><path class="fsktyl_0t wm-shine"/><path class="va7ib8her wm-k"/><path class="frx9hsrjd wm-a"/><path class="ihcg583dh wm-s"/><path class="r2b6r36-w wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:witch-hat"} {...others} />);
}

export default Component;
