import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/df0tbtqfy.css';
import '../../css/e/e-0n0ybuo.css';
import '../../css/y/ypwhm8bmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="df0tbtqfy"/><rect class="e-0n0ybuo"/><path class="ypwhm8bmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:focus-lock"} {...others} />);
}

export default Component;
