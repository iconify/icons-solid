import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncjh8b-x.css';
import '../../css/v/vub-3rnjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jncjh8b-x"/><path class="vub-3rnjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:minus-cirlce"} {...others} />);
}

export default Component;
