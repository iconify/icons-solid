import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z3h-f-dwr.css';
import '../../css/z/zrh0qisgt.css';
import '../../css/y/yyqrimbsy.css';
import '../../css/b/bbn2_0y3n.css';
import '../../css/n/n54ui0n9v.css';
import '../../css/o/ooo_t0buk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z3h-f-dwr"/><path class="zrh0qisgt"/><path class="yyqrimbsy"/><path class="bbn2_0y3n"/><path class="n54ui0n9v"/><path class="ooo_t0buk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:siren"} {...others} />);
}

export default Component;
