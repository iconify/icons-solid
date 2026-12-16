import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/avllke91y.css';
import '../../css/j/jjlg0ixre.css';
import '../../css/t/twmuwmb9m.css';
import '../../css/v/v67b6sb3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="avllke91y"/><path class="jjlg0ixre wm-shine"/><path class="twmuwmb9m"/><path class="v67b6sb3s wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lamp-desk"} {...others} />);
}

export default Component;
