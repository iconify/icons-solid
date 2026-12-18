import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/ts8z8cc3r.css';
import '../../css/r/r51b8rdbu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ts8z8cc3r"/><rect class="r51b8rdbu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pause"} {...others} />);
}

export default Component;
