import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/c/cql1pwtbp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="7.5" x2="10.5" y1="8" y2="11"/><line x1="10.5" x2="7.5" y1="8" y2="11"/><line x1="13.5" x2="16.5" y1="8" y2="11"/><line x1="16.5" x2="13.5" y1="8" y2="11"/><circle class="cql1pwtbp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dizzy"} {...others} />);
}

export default Component;
