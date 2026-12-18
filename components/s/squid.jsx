import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hg69942cd.css';
import '../../css/z/zqr5jccqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hg69942cd"/><line x1="12" x2="12" y1="13.5" y2="21"/><path class="zqr5jccqx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:squid"} {...others} />);
}

export default Component;
