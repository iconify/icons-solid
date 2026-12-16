import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j9ft117zm.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/w/wlygptboj.css';
import '../../css/z/zedebdbsx.css';
import '../../css/e/e06m9obkb.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/fx3wnfbnt.css';
import '../../css/i/iz8qzzvye.css';
import '../../css/t/tph_jjbix.css';
import '../../css/u/uqvdpzwdd.css';
import '../../css/w/w5xwq3_4k.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVG1wfxVduk" class="j9ft117zm"/></defs><g class="t_2lkqbxb"><path class="wlygptboj wm-shadow"/><path class="zedebdbsx"/><path class="e06m9obkb"/><use href="#SVG1wfxVduk" class="d2kvgvbvc"/><path class="fx3wnfbnt"/><use href="#SVG1wfxVduk" class="d2kvgvbvc"/><path class="iz8qzzvye"/><path class="tph_jjbix"/><path class="uqvdpzwdd wm-shine"/><path class="w5xwq3_4k wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:lamp-ceiling"} {...others} />);
}

export default Component;
