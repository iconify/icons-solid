import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nclji64da.css';
import '../../css/g/gk6w8zbfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nclji64da"/><line x1="12" x2="12" y1="3" y2="16.5"/><path class="gk6w8zbfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:install"} {...others} />);
}

export default Component;
