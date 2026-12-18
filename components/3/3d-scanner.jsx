import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkn42nsot.css';
import '../../css/t/t4dawfiuw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jkn42nsot"/><path class="t4dawfiuw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:3d-scanner"} {...others} />);
}

export default Component;
