import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/msvmsub2l.css';
import '../../css/e/emrw-wn6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="msvmsub2l"/><path class="emrw-wn6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:celsius"} {...others} />);
}

export default Component;
