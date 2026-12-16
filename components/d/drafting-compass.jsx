import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cfghxl8ym.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/b/bm5dc2n8s.css';
import '../../css/k/kxbi7dzss.css';
import '../../css/v/vg-_et1wc.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/t9nxst5vg.css';
import '../../css/n/n0wc2pktf.css';
import '../../css/x/xlcgdl2ge.css';
import '../../css/q/qzbtjqztv.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVGJpKJadzM" class="cfghxl8ym"/></defs><g class="t_2lkqbxb"><path class="bm5dc2n8s wm-shadow"/><path class="kxbi7dzss"/><path class="vg-_et1wc"/><use href="#SVGJpKJadzM" class="d2kvgvbvc"/><path class="t9nxst5vg"/><use href="#SVGJpKJadzM" class="d2kvgvbvc"/><path class="n0wc2pktf"/><path class="xlcgdl2ge"/><path class="qzbtjqztv wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:drafting-compass"} {...others} />);
}

export default Component;
