import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mt0mtjbtc.css';
import '../../css/d/dnz45mmtj.css';
import '../../css/b/bnlrkh8tu.css';
import '../../css/s/s8uosgbvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mt0mtjbtc"/><path class="dnz45mmtj"/><path class="bnlrkh8tu"/><path class="s8uosgbvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:joystick"} {...others} />);
}

export default Component;
