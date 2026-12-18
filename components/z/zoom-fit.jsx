import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4b0kn9nm.css';
import '../../css/n/nuyy6w3lg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m4b0kn9nm"/><circle class="nuyy6w3lg"/><line x1="13.75" x2="16" y1="13.75" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:zoom-fit"} {...others} />);
}

export default Component;
