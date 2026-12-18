import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nz6-78yqq.css';
import '../../css/a/a_udixb8e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nz6-78yqq"/><line x1="5" x2="19" y1="16.5" y2="16.5"/><path class="a_udixb8e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:workbench"} {...others} />);
}

export default Component;
