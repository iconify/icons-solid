import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3ynah8gn.css';
import '../../css/f/fpzrxub7f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d3ynah8gn"/><path class="fpzrxub7f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-wav"} {...others} />);
}

export default Component;
