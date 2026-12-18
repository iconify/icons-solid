import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ozhlzi40z.css';
import '../../css/x/xy4cuwbsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ozhlzi40z"/><circle class="xy4cuwbsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:number-8"} {...others} />);
}

export default Component;
