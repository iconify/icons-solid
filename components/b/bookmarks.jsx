import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zy4lni8mv.css';
import '../../css/i/iupp-r5fj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zy4lni8mv"/><path class="iupp-r5fj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bookmarks"} {...others} />);
}

export default Component;
