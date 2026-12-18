import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tudjbd2xs.css';
import '../../css/c/cbdxsjbkr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="tudjbd2xs"/><path class="cbdxsjbkr"/><line x1="7.25" x2="7.25" y1="13" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/><line x1="16.75" x2="16.75" y1="13" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:piano"} {...others} />);
}

export default Component;
