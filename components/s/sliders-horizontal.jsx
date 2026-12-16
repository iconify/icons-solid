import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/b/btk2sabnq.css';
import '../../css/r/reaa_gy1q.css';
import '../../css/y/ygkm_4b2i.css';
import '../../css/e/em6xqkc9p.css';
import '../../css/b/bgq352bkn.css';
import '../../css/g/g3ozcm_oh.css';
import '../../css/p/pmkr8qb6m.css';
import '../../css/c/cclge1lip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="btk2sabnq wm-shadow"/><path class="reaa_gy1q"/><path class="ygkm_4b2i"/><path class="em6xqkc9p"/><path class="bgq352bkn"/><path class="g3ozcm_oh"/><path class="pmkr8qb6m wm-deco"/><path class="cclge1lip wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:sliders-horizontal"} {...others} />);
}

export default Component;
