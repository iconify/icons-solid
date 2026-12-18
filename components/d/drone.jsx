import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zcrcylsxu.css';
import '../../css/w/w65t7vpsn.css';
import '../../css/d/dos_yhbgg.css';
import '../../css/e/ez1x61b2a.css';
import '../../css/z/zbcnefuyz.css';
import '../../css/u/uiz8bme6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="zcrcylsxu"/><circle class="w65t7vpsn"/><circle class="dos_yhbgg"/><circle class="ez1x61b2a"/><rect class="zbcnefuyz"/><path class="uiz8bme6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drone"} {...others} />);
}

export default Component;
