import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bgsufyqve.css';
import '../../css/n/nknrgtbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bgsufyqve"/><path class="nknrgtbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:slow-motion"} {...others} />);
}

export default Component;
