import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d6jc_y31t.css';
import '../../css/c/clndewbrl.css';
import '../../css/b/b4jl2ebaz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d6jc_y31t"/><path class="clndewbrl"/><path class="b4jl2ebaz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:triangle"} {...others} />);
}

export default Component;
