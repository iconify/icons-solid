import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfelw5qjr.css';
import '../../css/q/qmyhzlbfb.css';
import '../../css/f/f87wa0bbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rfelw5qjr"/><rect class="qmyhzlbfb"/><path class="f87wa0bbs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dual-sim"} {...others} />);
}

export default Component;
