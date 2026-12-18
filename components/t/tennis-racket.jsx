import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b3ig6l91o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b3ig6l91o"/><line x1="13.85" x2="20.25" y1="13.85" y2="20.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tennis-racket"} {...others} />);
}

export default Component;
