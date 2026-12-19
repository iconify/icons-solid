import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h6b5tghsg.css';
import '../../css/l/l7bia5acn.css';
import '../../css/p/pxyheqb6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h6b5tghsg"/><path class="l7bia5acn"/><path class="pxyheqb6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dollar-square"} {...others} />);
}

export default Component;
