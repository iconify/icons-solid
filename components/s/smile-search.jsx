import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae9hytb0m.css';
import '../../css/l/lzv0xjbga.css';
import '../../css/m/m_r0_ib6g.css';
import '../../css/j/jex3xfbev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ae9hytb0m"/><circle class="lzv0xjbga"/><circle class="m_r0_ib6g"/><path class="jex3xfbev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smile-search"} {...others} />);
}

export default Component;
