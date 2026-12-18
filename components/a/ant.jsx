import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r8rsbnfrw.css';
import '../../css/z/zh0v67dmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="r8rsbnfrw"/><path class="zh0v67dmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ant"} {...others} />);
}

export default Component;
