import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6l9c_b_y.css';
import '../../css/u/uk55qvbnt.css';
import '../../css/d/d-gma2bjf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k6l9c_b_y"/><circle class="uk55qvbnt"/><path class="d-gma2bjf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:permissions"} {...others} />);
}

export default Component;
