import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jf06hebas.css';
import '../../css/l/lzu4zzijj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jf06hebas"/><path class="lzu4zzijj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:revote"} {...others} />);
}

export default Component;
