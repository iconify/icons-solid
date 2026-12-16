import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/z/zwd2_1o0u.css';
import '../../css/u/u63z6vbjq.css';
import '../../css/l/lgwumcjxz.css';
import '../../css/z/zk0akxrxz.css';
import '../../css/h/h9dd1db7f.css';
import '../../css/h/hdt-7zpax.css';
import '../../css/g/g7zacjbsc.css';
import '../../css/k/kcqdijbjs.css';
import '../../css/p/p0llcabup.css';
import '../../css/x/xair0db3c.css';
import '../../css/g/gfu2o4xmr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow zwd2_1o0u"/><path class="u63z6vbjq"/><path class="lgwumcjxz"/><path class="zk0akxrxz"/><path class="h9dd1db7f"/><path class="hdt-7zpax"/><path class="g7zacjbsc"/><path class="kcqdijbjs"/><path class="p0llcabup wm-s"/><path class="wm-shine xair0db3c"/><path class="gfu2o4xmr wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:watermelon"} {...others} />);
}

export default Component;
