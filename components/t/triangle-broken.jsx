import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uqaf1ibwn.css';
import '../../css/c/clndewbrl.css';
import '../../css/b/b4jl2ebaz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uqaf1ibwn"/><path class="clndewbrl"/><path class="b4jl2ebaz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:triangle-broken"} {...others} />);
}

export default Component;
