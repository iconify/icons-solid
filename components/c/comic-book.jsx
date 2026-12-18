import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r74nz77gr.css';
import '../../css/e/e7jd6cwuz.css';
import '../../css/n/nwjb9vxkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="r74nz77gr"/><line x1="4" x2="20" y1="9" y2="9"/><line x1="9.5" x2="9.5" y1="9" y2="21.25"/><path class="e7jd6cwuz"/><path class="nwjb9vxkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:comic-book"} {...others} />);
}

export default Component;
