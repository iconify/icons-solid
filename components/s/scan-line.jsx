import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/vsmh0hb3g.css';
import '../../css/w/wi2rp9biz.css';
import '../../css/x/xhnfnnbxi.css';
import '../../css/n/negvg-bgv.css';
import '../../css/c/cq9ww5f2y.css';
import '../../css/p/pefabhbls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="vsmh0hb3g wm-shadow"/><path class="wi2rp9biz"/><path class="xhnfnnbxi"/><path class="negvg-bgv"/><path class="cq9ww5f2y wm-shine"/><path class="pefabhbls wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:scan-line"} {...others} />);
}

export default Component;
