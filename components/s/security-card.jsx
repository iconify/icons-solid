import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w31k6wb3p.css';
import '../../css/t/te-ox0bou.css';
import '../../css/p/pwy9az4qp.css';
import '../../css/x/x45yngbyc.css';
import '../../css/b/bac-qnlcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w31k6wb3p"/><path class="te-ox0bou"/><path class="pwy9az4qp"/><path class="x45yngbyc"/><path class="bac-qnlcf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-card"} {...others} />);
}

export default Component;
