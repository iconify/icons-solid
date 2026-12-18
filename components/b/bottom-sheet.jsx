import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y21_eht4d.css';
import '../../css/o/o__9wgbni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y21_eht4d"/><path class="o__9wgbni"/><line x1="10.5" x2="13.5" y1="15.75" y2="15.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bottom-sheet"} {...others} />);
}

export default Component;
