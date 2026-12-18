import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zovzk0b9k.css';
import '../../css/b/b226m6b-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="zovzk0b9k"/><path class="b226m6b-r"/><line x1="7.5" x2="16.5" y1="6" y2="6"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ring"} {...others} />);
}

export default Component;
