import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ny4ybqbzc.css';
import '../../css/j/jljx_1btf.css';
import '../../css/a/ahoy17bma.css';
import '../../css/u/uhjzkac9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ny4ybqbzc"/><path class="jljx_1btf"/><path class="ahoy17bma"/><path class="uhjzkac9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-broken"} {...others} />);
}

export default Component;
