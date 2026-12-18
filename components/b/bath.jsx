import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yirxaabex.css';
import '../../css/d/d3dyz25ef.css';
import '../../css/o/o9kegmkfz.css';
import '../../css/d/dk2docc5o.css';
import '../../css/x/xb17g7bab.css';
import '../../css/c/c_-m7yb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yirxaabex"/><path class="d3dyz25ef"/><path class="o9kegmkfz"/><path class="dk2docc5o"/><path class="xb17g7bab"/><path class="c_-m7yb1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bath"} {...others} />);
}

export default Component;
