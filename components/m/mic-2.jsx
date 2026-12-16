import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wtlcxtb5p.css';
import '../../css/g/gv9oxub8l.css';
import '../../css/j/j2su9pvhy.css';
import '../../css/r/rn9at4brp.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wtlcxtb5p"/><path class="gv9oxub8l wm-shine"/><path class="j2su9pvhy wm-k"/><path class="rn9at4brp wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mic-2"} {...others} />);
}

export default Component;
