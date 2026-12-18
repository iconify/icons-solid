import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/la5qfrrxr.css';
import '../../css/b/b3pwhu3rv.css';
import '../../css/o/o_v_subpw.css';
import '../../css/x/xia4xk-qv.css';
import '../../css/d/dr7rpxf4u.css';
import '../../css/z/zrxhg_anf.css';
import '../../css/y/ymas9jbiy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="la5qfrrxr"/><rect class="b3pwhu3rv"/><rect class="o_v_subpw"/><rect class="xia4xk-qv"/><rect class="dr7rpxf4u"/><rect class="zrxhg_anf"/><rect class="ymas9jbiy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:macro-pad"} {...others} />);
}

export default Component;
