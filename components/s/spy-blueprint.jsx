import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/ja35uebrs.css';
import '../../css/b/bzfdxpbcv.css';
import '../../css/x/xe1y0bbmu.css';
import '../../css/a/aso45rq7c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="ja35uebrs wm-deco"/><path class="bzfdxpbcv wm-k"/><path class="wm-a xe1y0bbmu"/><path class="aso45rq7c wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:spy-blueprint"} {...others} />);
}

export default Component;
