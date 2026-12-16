import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x3yyiab7u.css';
import '../../css/k/k-ons2n0i.css';
import '../../css/t/t25lorbzn.css';
import '../../css/f/fr5vlrisj.css';
import '../../css/e/evevf5bhv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="x3yyiab7u"/><path class="k-ons2n0i wm-shine"/><path class="t25lorbzn wm-k"/><path class="fr5vlrisj wm-a"/><path class="evevf5bhv wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:candy-cane"} {...others} />);
}

export default Component;
