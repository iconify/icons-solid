import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5pmivbgj.css';
import '../../css/n/n9nc2efke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="u5pmivbgj"/><path class="n9nc2efke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:radiation"} {...others} />);
}

export default Component;
