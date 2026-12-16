import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/ttt3w517n.css';
import '../../css/u/u9epy0bex.css';
import '../../css/e/exyccwbki.css';
import '../../css/b/bgl1x1exh.css';
import '../../css/v/vjr8b9jwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ttt3w517n"/><path class="u9epy0bex wm-shine"/><path class="exyccwbki wm-k"/><path class="bgl1x1exh wm-a"/><path class="vjr8b9jwh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hot-dog"} {...others} />);
}

export default Component;
