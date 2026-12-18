import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/a/aqhok2bbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="aqhok2bbj"/><line x1="14.83" x2="18.36" y1="14.83" y2="18.36"/><line x1="9.17" x2="5.64" y1="14.83" y2="18.36"/><line x1="9.17" x2="5.64" y1="9.17" y2="5.64"/><line x1="14.83" x2="18.36" y1="9.17" y2="5.64"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lifebuoy"} {...others} />);
}

export default Component;
