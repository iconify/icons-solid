import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/d88fzabcc.css';
import '../../css/u/uz1jkxvjl.css';
import '../../css/g/gq_qd3bxd.css';
import '../../css/h/hfp-x3z3m.css';
import '../../css/j/j3o9m9zoo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="d88fzabcc"/><path class="uz1jkxvjl"/><path class="gq_qd3bxd"/><path class="hfp-x3z3m"/><path class="j3o9m9zoo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:list-x"} {...others} />);
}

export default Component;
