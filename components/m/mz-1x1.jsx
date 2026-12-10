import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xkkc99bna.css';
import '../../css/w/wq1qmjb1h.css';
import '../../css/b/bgwih2_7k.css';
import '../../css/h/hzo5gcb3v.css';
import '../../css/f/f_p8oibew.css';
import '../../css/u/uu29nobjv.css';
import '../../css/z/zjevypxov.css';
import '../../css/j/jzg11dbel.css';
import '../../css/e/eesxqgtxe.css';
import '../../css/i/iznpryb-i.css';
import '../../css/e/e7fs6hb3g.css';
import '../../css/u/uv3rc_b5j.css';
import '../../css/e/exxf96x3c.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGKmUmGbAK"><path class="xkkc99bna"/></clipPath></defs><g clip-path="url(#SVGKmUmGbAK)" transform="scale(1.0321)"><path class="wq1qmjb1h"/><path class="bgwih2_7k"/><path class="hzo5gcb3v"/><path class="f_p8oibew"/><path class="uu29nobjv"/><path class="zjevypxov"/><path class="jzg11dbel"/><path class="eesxqgtxe"/><path class="iznpryb-i"/><path class="e7fs6hb3g"/><path class="uv3rc_b5j"/><path class="exxf96x3c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mz-1x1"} {...others} />);
}

export default Component;
