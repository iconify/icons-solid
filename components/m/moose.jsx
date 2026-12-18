import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bukz0okaw.css';
import '../../css/z/zfj8jkb-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bukz0okaw"/><path class="zfj8jkb-b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moose"} {...others} />);
}

export default Component;
