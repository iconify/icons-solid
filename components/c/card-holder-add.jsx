import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/twby8mlgl.css';
import '../../css/h/hgi9a9biu.css';
import '../../css/h/hex-qkmfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="twby8mlgl"/><path class="hgi9a9biu"/><path class="hex-qkmfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-holder-add"} {...others} />);
}

export default Component;
