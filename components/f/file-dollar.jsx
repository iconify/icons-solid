import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/avyamnv9s.css';
import '../../css/n/ni8gopcqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="avyamnv9s"/><path class="ni8gopcqo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-dollar"} {...others} />);
}

export default Component;
