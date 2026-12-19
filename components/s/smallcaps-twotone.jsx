import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5i_edbcg.css';
import '../../css/q/qtta0ihky.css';
import '../../css/c/cku1zpbit.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j02c88bmm.css';
import '../../css/s/se686ucwl.css';
import '../../css/u/ulsx0hh5k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i5i_edbcg"/><path class="qtta0ihky"/><path class="cku1zpbit"/><g class="n52mgrb1s"><path class="j02c88bmm"/><path class="se686ucwl"/><path class="ulsx0hh5k"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smallcaps-twotone"} {...others} />);
}

export default Component;
