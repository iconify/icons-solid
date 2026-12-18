import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fz9um3bxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fz9um3bxz"/><line x1="12" x2="12" y1="6.5" y2="20.5"/><line x1="5.5" x2="9.5" y1="9" y2="9.5"/><line x1="5.5" x2="9.5" y1="12.5" y2="13"/><line x1="14.5" x2="18.5" y1="9.5" y2="9"/><line x1="14.5" x2="18.5" y1="13" y2="12.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:book-open-text"} {...others} />);
}

export default Component;
