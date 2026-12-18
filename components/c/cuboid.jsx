import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bzpp1fb8n.css';
import '../../css/s/s05m-dbpq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bzpp1fb8n"/><path class="s05m-dbpq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cuboid"} {...others} />);
}

export default Component;
