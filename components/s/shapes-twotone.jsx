import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/thjpcubvq.css';
import '../../css/g/g6nj7wbwr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="thjpcubvq"/><path class="g6nj7wbwr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shapes-twotone"} {...others} />);
}

export default Component;
