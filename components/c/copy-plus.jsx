import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/u/utxthgb7m.css';
import '../../css/c/cj9qe-bak.css';
import '../../css/t/tjesy1lct.css';
import '../../css/k/k-vescbuk.css';
import '../../css/z/zutyk-bxl.css';
import '../../css/y/yton2hb2i.css';
import '../../css/a/aoxencybm.css';
import '../../css/z/zeo3ubcby.css';
import '../../css/a/anc8o49yc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="utxthgb7m wm-shadow"/><path class="cj9qe-bak"/><path class="tjesy1lct"/><path class="k-vescbuk"/><path class="zutyk-bxl"/><path class="wm-s yton2hb2i"/><path class="aoxencybm wm-s"/><path class="wm-s zeo3ubcby"/><path class="anc8o49yc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:copy-plus"} {...others} />);
}

export default Component;
