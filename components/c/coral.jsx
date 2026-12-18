import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iag00d-vp.css';
import '../../css/u/uxrvg1bib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iag00d-vp"/><path class="uxrvg1bib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coral"} {...others} />);
}

export default Component;
