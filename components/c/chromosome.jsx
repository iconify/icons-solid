import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wdim1j-jj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wdim1j-jj"/><line x1="6.75" x2="9.75" y1="16.5" y2="16.5"/><line x1="14.25" x2="17.25" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chromosome"} {...others} />);
}

export default Component;
