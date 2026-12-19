import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ytom83m6l.css';
import '../../css/m/m8-l18b4r.css';
import '../../css/e/eby9j98xl.css';
import '../../css/n/n8hrj6bci.css';
import '../../css/h/hkgjgbqow.css';
import '../../css/f/f4xkllbsz.css';
import '../../css/v/v3n_gtb5n.css';
import '../../css/d/daxn-2b-g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ytom83m6l"/><path class="m8-l18b4r"/><path class="eby9j98xl"/><path class="n8hrj6bci"/><path class="hkgjgbqow"/><path class="f4xkllbsz"/><path class="v3n_gtb5n"/><path class="daxn-2b-g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:robot-bulk"} {...others} />);
}

export default Component;
