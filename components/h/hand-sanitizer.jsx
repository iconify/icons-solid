import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zvfpu5wbh.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/y/yb8s9mbdk.css';
import '../../css/r/rc0plqbve.css';
import '../../css/w/w35aqsb6a.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wdtctncee.css';
import '../../css/f/f5x7vub9i.css';
import '../../css/z/zxf0m7b1p.css';
import '../../css/r/r_-gtnb4d.css';
import '../../css/r/r8y3-jp9j.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVGNmSMwcvZ" class="zvfpu5wbh"/></defs><g class="t_2lkqbxb"><path class="wm-shadow yb8s9mbdk"/><path class="rc0plqbve"/><path class="w35aqsb6a"/><use href="#SVGNmSMwcvZ" class="d2kvgvbvc"/><path class="wdtctncee"/><use href="#SVGNmSMwcvZ" class="d2kvgvbvc"/><path class="f5x7vub9i"/><path class="zxf0m7b1p"/><path class="r_-gtnb4d wm-shine"/><path class="r8y3-jp9j wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:hand-sanitizer"} {...others} />);
}

export default Component;
