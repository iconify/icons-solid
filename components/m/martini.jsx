import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fn3l47d1f.css';
import '../../css/t/tu0tv9bgb.css';
import '../../css/s/soz420yyb.css';
import '../../css/u/uemy96bnl.css';
import '../../css/k/kxcrgerlq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fn3l47d1f"/><path class="tu0tv9bgb wm-shine"/><path class="soz420yyb wm-k"/><path class="uemy96bnl wm-a"/><path class="kxcrgerlq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:martini"} {...others} />);
}

export default Component;
