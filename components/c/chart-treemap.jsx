import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jh-d33clr.css';
import '../../css/i/i73dflbia.css';
import '../../css/y/y9v7cgnbs.css';
import '../../css/y/yldybt4nc.css';
import '../../css/t/tqggsccpb.css';
import '../../css/l/lee5hmbrs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="jh-d33clr wm-shadow"/><path class="i73dflbia"/><path class="y9v7cgnbs"/><path class="yldybt4nc"/><path class="tqggsccpb"/><path class="lee5hmbrs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:chart-treemap"} {...others} />);
}

export default Component;
