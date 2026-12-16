import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bek2dhbvo.css';
import '../../css/e/epmnogo-u.css';
import '../../css/i/ip7bd1boj.css';
import '../../css/e/e0m4twbph.css';
import '../../css/z/zelilccbs.css';
import '../../css/p/pl_2mvvxk.css';
import '../../css/s/sem0pkbjr.css';
import '../../css/c/cprrfnotw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="bek2dhbvo"/><path class="epmnogo-u"/><path class="ip7bd1boj wm-shine"/><path class="e0m4twbph wm-k"/><path class="wm-a zelilccbs"/><path class="pl_2mvvxk wm-s"/><path class="sem0pkbjr"/><path class="cprrfnotw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:spray-can"} {...others} />);
}

export default Component;
