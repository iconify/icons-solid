import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f5qyb8bvy.css';
import '../../css/c/cg7vlfvfy.css';
import '../../css/y/ytgi3k7su.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="f5qyb8bvy"/><path class="cg7vlfvfy"/><path class="ytgi3k7su"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:warning-hexagon"} {...others} />);
}

export default Component;
