import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cbqkb-a.css';
import '../../css/n/nptxpg4be.css';
import '../../css/z/zz_wo_lnj.css';
import '../../css/f/fnvguz9wg.css';
import '../../css/b/bpdk1ibgf.css';
import '../../css/j/j4o85uo4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w2cbqkb-a"/><path class="nptxpg4be"/><path class="zz_wo_lnj"/><path class="fnvguz9wg"/><path class="bpdk1ibgf"/><path class="j4o85uo4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:database-add"} {...others} />);
}

export default Component;
