import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cbqkb-a.css';
import '../../css/e/eygptjpol.css';
import '../../css/z/zz_wo_lnj.css';
import '../../css/m/mo5exbbjg.css';
import '../../css/d/du0i6d2in.css';
import '../../css/z/znxhk2ess.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w2cbqkb-a"/><path class="eygptjpol"/><path class="zz_wo_lnj"/><path class="mo5exbbjg"/><path class="du0i6d2in"/><path class="znxhk2ess"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:database-search"} {...others} />);
}

export default Component;
