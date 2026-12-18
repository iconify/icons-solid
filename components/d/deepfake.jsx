import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ox2ejb2cv.css';
import '../../css/k/kk4eq6t4e.css';
import '../../css/e/eaq_-165t.css';
import '../../css/o/ogg7bacik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ox2ejb2cv"/><circle class="kk4eq6t4e"/><circle class="eaq_-165t"/><path class="ogg7bacik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:deepfake"} {...others} />);
}

export default Component;
