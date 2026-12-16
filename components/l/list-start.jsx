import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/q/q-vy4dkxe.css';
import '../../css/j/j9crl_tws.css';
import '../../css/e/e5dxmzapt.css';
import '../../css/x/xu1-pbswi.css';
import '../../css/w/wauo6gbsm.css';
import '../../css/y/yxu915t1o.css';
import '../../css/e/eoqeyrb1n.css';
import '../../css/p/pkon25brz.css';
import '../../css/a/aipe2f5ls.css';
import '../../css/q/qb6ivcceb.css';
import '../../css/z/zdq4a5orf.css';
import '../../css/o/okvxjf-pu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="q-vy4dkxe wm-shadow"/><path class="j9crl_tws wm-shadow"/><path class="e5dxmzapt"/><path class="xu1-pbswi"/><path class="wauo6gbsm"/><path class="yxu915t1o"/><path class="eoqeyrb1n"/><path class="pkon25brz"/><path class="aipe2f5ls"/><path class="qb6ivcceb wm-a"/><path class="wm-shine zdq4a5orf"/><path class="okvxjf-pu wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:list-start"} {...others} />);
}

export default Component;
