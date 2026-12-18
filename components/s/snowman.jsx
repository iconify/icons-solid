import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cv_7_4bvk.css';
import '../../css/j/j0w7jdwqh.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/w/w3c_g5ymu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="cv_7_4bvk"/><circle class="j0w7jdwqh"/><line x1="6.5" x2="3.75" y1="12.5" y2="10.25"/><line x1="17.5" x2="20.25" y1="12.5" y2="10.25"/><circle class="mvj9hxb9h"/><circle class="w3c_g5ymu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:snowman"} {...others} />);
}

export default Component;
