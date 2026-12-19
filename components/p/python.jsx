import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqqxr_3jg.css';
import '../../css/c/ct5dvx3vn.css';
import '../../css/j/jhw0bq9mg.css';
import '../../css/n/n22jitknr.css';
import '../../css/j/j-ajxg53r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tqqxr_3jg"/><path class="ct5dvx3vn"/><path class="jhw0bq9mg"/><path class="n22jitknr"/><path class="j-ajxg53r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:python"} {...others} />);
}

export default Component;
