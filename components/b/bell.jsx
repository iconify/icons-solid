import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j9yl3cc4a.css';
import '../../css/w/w0jia7bjw.css';
import '../../css/a/ap3iftbym.css';
import '../../css/v/vqqd3w6vm.css';
import '../../css/c/cku75ywfn.css';
import '../../css/f/fyft8olgj.css';
import '../../css/m/mof7aibcu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="j9yl3cc4a"/><path class="w0jia7bjw"/><path class="ap3iftbym wm-shine"/><path class="vqqd3w6vm wm-k"/><path class="cku75ywfn wm-a"/><path class="fyft8olgj"/><path class="mof7aibcu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bell"} {...others} />);
}

export default Component;
