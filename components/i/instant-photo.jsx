import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ehe-29bek.css';
import '../../css/x/xyut9u71m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ehe-29bek"/><rect class="xyut9u71m"/><line x1="9.5" x2="14.5" y1="18.25" y2="18.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:instant-photo"} {...others} />);
}

export default Component;
