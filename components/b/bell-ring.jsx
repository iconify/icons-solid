import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j9yl3cc4a.css';
import '../../css/w/w0jia7bjw.css';
import '../../css/a/ap3iftbym.css';
import '../../css/v/vqqd3w6vm.css';
import '../../css/c/cku75ywfn.css';
import '../../css/x/x2y1m3vit.css';
import '../../css/k/ko4nl-bqx.css';
import '../../css/w/w4ncidejn.css';
import '../../css/t/t2rqdccmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="j9yl3cc4a"/><path class="w0jia7bjw"/><path class="ap3iftbym wm-shine"/><path class="vqqd3w6vm wm-k"/><path class="cku75ywfn wm-a"/><path class="wm-s x2y1m3vit"/><path class="ko4nl-bqx"/><path class="w4ncidejn"/><path class="t2rqdccmg wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bell-ring"} {...others} />);
}

export default Component;
