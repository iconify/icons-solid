import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cbqkb-a.css';
import '../../css/e/eygptjpol.css';
import '../../css/z/zz_wo_lnj.css';
import '../../css/f/fnvguz9wg.css';
import '../../css/b/bpdk1ibgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w2cbqkb-a"/><path class="eygptjpol"/><path class="zz_wo_lnj"/><path class="fnvguz9wg"/><path class="bpdk1ibgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:database-minus"} {...others} />);
}

export default Component;
