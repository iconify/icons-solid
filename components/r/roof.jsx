import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-ortd1cc.css';
import '../../css/m/m_z202b0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w-ortd1cc"/><path class="m_z202b0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:roof"} {...others} />);
}

export default Component;
