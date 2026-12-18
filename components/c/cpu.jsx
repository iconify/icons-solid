import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zutqksbqk.css';
import '../../css/v/vv0u9-ufy.css';
import '../../css/y/y2bytkbkc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zutqksbqk"/><rect class="vv0u9-ufy"/><path class="y2bytkbkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cpu"} {...others} />);
}

export default Component;
