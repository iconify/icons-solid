import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zt7bnhb7y.css';
import '../../css/y/y59hn0bke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zt7bnhb7y"/><path class="y59hn0bke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cowboy"} {...others} />);
}

export default Component;
