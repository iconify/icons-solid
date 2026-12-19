import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kpecp7b3s.css';
import '../../css/v/v7te26qbu.css';
import '../../css/f/f1_za2bem.css';
import '../../css/w/w3x_sebja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kpecp7b3s"/><path class="v7te26qbu"/><path class="f1_za2bem"/><path class="w3x_sebja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mirroring-screen"} {...others} />);
}

export default Component;
