import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q4i39zbfo.css';
import '../../css/y/y7mx84baa.css';
import '../../css/n/nr9bwi8rr.css';
import '../../css/e/e3353_j-s.css';
import '../../css/g/gpkfmybbw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q4i39zbfo"/><circle class="y7mx84baa"/><circle class="nr9bwi8rr"/><circle class="e3353_j-s"/><circle class="gpkfmybbw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:peanut"} {...others} />);
}

export default Component;
