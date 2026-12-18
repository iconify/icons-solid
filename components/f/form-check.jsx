import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ym0d7sb3t.css';
import '../../css/b/bsd25acqz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="9" y1="3.5" y2="3.5"/><rect class="ym0d7sb3t"/><line x1="3.5" x2="9" y1="14" y2="14"/><path class="bsd25acqz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:form-check"} {...others} />);
}

export default Component;
