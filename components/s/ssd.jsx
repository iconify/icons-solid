import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3jfpybnn.css';
import '../../css/z/zobtaob_b.css';
import '../../css/a/a6h11icdc.css';
import '../../css/p/pts2-acil.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y3jfpybnn"/><path class="zobtaob_b"/><path class="a6h11icdc"/><path class="pts2-acil"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ssd"} {...others} />);
}

export default Component;
