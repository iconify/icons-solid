import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h6744hbbj.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/d/dof4ecbvp.css';
import '../../css/b/b1ygfxb3a.css';
import '../../css/z/zz3idbb0h.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/slhl4xbiw.css';
import '../../css/h/h3gs2tbeg.css';
import '../../css/g/gqeyegbxr.css';
import '../../css/t/t1ph39h0l.css';
import '../../css/i/iqhjyybzt.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVG35c4leMp" class="h6744hbbj"/></defs><g class="t_2lkqbxb"><path class="dof4ecbvp wm-shadow"/><path class="b1ygfxb3a"/><path class="zz3idbb0h"/><use href="#SVG35c4leMp" class="d2kvgvbvc"/><path class="slhl4xbiw"/><use href="#SVG35c4leMp" class="d2kvgvbvc"/><path class="h3gs2tbeg"/><path class="gqeyegbxr wm-shine"/><path class="t1ph39h0l wm-deco"/><path class="iqhjyybzt wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:bring-to-front"} {...others} />);
}

export default Component;
