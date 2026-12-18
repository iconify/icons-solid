import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a78ijgbzh.css';
import '../../css/y/yp029wbwj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a78ijgbzh"/><path class="yp029wbwj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:whiskey-glass"} {...others} />);
}

export default Component;
