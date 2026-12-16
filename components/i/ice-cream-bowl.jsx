import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/c/cgam1quzc.css';
import '../../css/j/jqvemqb8p.css';
import '../../css/n/n-nueobje.css';
import '../../css/q/qmpnvab0i.css';
import '../../css/q/qa-meurfp.css';
import '../../css/a/aqb0n6b3w.css';
import '../../css/a/akvr8ibym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="cgam1quzc wm-shadow"/><path class="jqvemqb8p"/><path class="n-nueobje"/><path class="qmpnvab0i"/><path class="qa-meurfp"/><path class="aqb0n6b3w wm-shine"/><path class="akvr8ibym wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:ice-cream-bowl"} {...others} />);
}

export default Component;
