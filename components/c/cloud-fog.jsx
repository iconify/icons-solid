import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzqmbcbqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rzqmbcbqf"/><line x1="3.5" x2="16" y1="17" y2="17"/><line x1="8" x2="20.5" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-fog"} {...others} />);
}

export default Component;
