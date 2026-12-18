import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c_i_h9b0f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c_i_h9b0f"/><line x1="4" x2="15" y1="20" y2="9"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:quill"} {...others} />);
}

export default Component;
