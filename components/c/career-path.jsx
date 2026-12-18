import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gj3d46n_s.css';
import '../../css/f/frgmhjb5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gj3d46n_s"/><line x1="4" x2="10.5" y1="12.5" y2="6"/><path class="frgmhjb5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:career-path"} {...others} />);
}

export default Component;
