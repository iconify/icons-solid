import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/asuw9-t5i.css';
import '../../css/y/ytopibb5c.css';
import '../../css/s/snx9kubwx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="asuw9-t5i"/><circle class="ytopibb5c"/><path class="snx9kubwx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:id-badge-check"} {...others} />);
}

export default Component;
