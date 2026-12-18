import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/p/prvj5fb8d.css';
import '../../css/s/s1zc9ibxu.css';
import '../../css/c/c9uapbcsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uru0ifjob"/><path class="prvj5fb8d"/><circle class="s1zc9ibxu"/><path class="c9uapbcsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:image-share"} {...others} />);
}

export default Component;
