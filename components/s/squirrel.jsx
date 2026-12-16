import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/j/jxfqvx14d.css';
import '../../css/u/ux02g-bca.css';
import '../../css/h/he_sscbdn.css';
import '../../css/c/c2teku5rp.css';
import '../../css/u/urje6x0ng.css';
import '../../css/y/y6tlxfe2j.css';
import '../../css/f/fpr348e2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="jxfqvx14d wm-shadow"/><path class="ux02g-bca"/><path class="he_sscbdn"/><path class="c2teku5rp"/><path class="urje6x0ng"/><path class="wm-shine y6tlxfe2j"/><path class="fpr348e2o wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:squirrel"} {...others} />);
}

export default Component;
