import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jwj8_sbfl.css';
import '../../css/p/p3dg9abrj.css';
import '../../css/d/d3kvunb7p.css';
import '../../css/j/jycn_fbwy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jwj8_sbfl"/><path class="p3dg9abrj"/><path class="d3kvunb7p"/><path class="jycn_fbwy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-broken"} {...others} />);
}

export default Component;
