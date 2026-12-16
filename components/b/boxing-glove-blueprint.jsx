import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/z/zyx_yod3l.css';
import '../../css/c/c8ufk8bwh.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/i/ixr6mvb1w.css';
import '../../css/a/abs7q3r7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco zyx_yod3l"/><path class="c8ufk8bwh wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="ixr6mvb1w wm-k"/><path class="abs7q3r7t wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:boxing-glove-blueprint"} {...others} />);
}

export default Component;
