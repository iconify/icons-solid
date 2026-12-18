import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fu-hw9fgo.css';
import '../../css/v/vyoq06bwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fu-hw9fgo"/><path class="vyoq06bwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flex-align-right"} {...others} />);
}

export default Component;
