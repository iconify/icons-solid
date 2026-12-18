import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy1wvzwyo.css';
import '../../css/t/t0fx8bxig.css';
import '../../css/z/zs7rdxtfs.css';
import '../../css/j/j52e87bbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xy1wvzwyo"/><path class="t0fx8bxig"/><rect class="zs7rdxtfs"/><circle class="j52e87bbs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blender"} {...others} />);
}

export default Component;
