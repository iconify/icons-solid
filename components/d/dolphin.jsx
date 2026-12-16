import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ogoouhpkl.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/fk59-tbwo.css';
import '../../css/k/kefsrhkqc.css';
import '../../css/f/fx9zomalf.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/pomc9t3yb.css';
import '../../css/z/zsl6-d2pf.css';
import '../../css/i/iwhvktb-a.css';
import '../../css/c/cbfghkf_z.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVGazWoQbMX" class="ogoouhpkl"/></defs><g class="t_2lkqbxb"><path class="fk59-tbwo wm-shadow"/><path class="kefsrhkqc"/><path class="fx9zomalf"/><use href="#SVGazWoQbMX" class="d2kvgvbvc"/><path class="pomc9t3yb"/><use href="#SVGazWoQbMX" class="d2kvgvbvc"/><path class="zsl6-d2pf"/><path class="iwhvktb-a"/><path class="cbfghkf_z wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:dolphin"} {...others} />);
}

export default Component;
