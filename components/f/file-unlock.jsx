import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/avyamnv9s.css';
import '../../css/h/h2dc24beg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="avyamnv9s"/><path class="h2dc24beg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-unlock"} {...others} />);
}

export default Component;
