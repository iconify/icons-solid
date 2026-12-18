import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dgo6qrtcs.css';
import '../../css/m/m_86a_urp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dgo6qrtcs"/><path class="m_86a_urp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bug-check"} {...others} />);
}

export default Component;
