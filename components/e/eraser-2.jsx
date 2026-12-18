import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/h/h5cmjhbkv.css';
import '../../css/q/qa95g-byh.css';
import '../../css/j/jywrvfb9k.css';
import '../../css/r/rvkp3-b2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="h5cmjhbkv"/><path class="qa95g-byh"/><path class="jywrvfb9k"/><path class="rvkp3-b2o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:eraser-2"} {...others} />);
}

export default Component;
