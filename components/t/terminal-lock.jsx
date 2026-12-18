import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n7ty4jysx.css';
import '../../css/l/l84u0mbbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n7ty4jysx"/><path class="l84u0mbbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:terminal-lock"} {...others} />);
}

export default Component;
