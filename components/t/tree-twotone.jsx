import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4zukubrc.css';
import '../../css/t/t4zjacc9g.css';
import '../../css/j/j9mu9qb8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t4zukubrc"/><path class="t4zjacc9g"/><path class="j9mu9qb8f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tree-twotone"} {...others} />);
}

export default Component;
