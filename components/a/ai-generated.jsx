import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jsrfp98ey.css';
import '../../css/y/y0v1hubjv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jsrfp98ey"/><path class="y0v1hubjv"/><line x1="7.55" x2="12.45" y1="14" y2="14"/><line x1="17" x2="17" y1="7" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ai-generated"} {...others} />);
}

export default Component;
