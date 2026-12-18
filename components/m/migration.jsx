import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f30lcdbvh.css';
import '../../css/g/glltizeaz.css';
import '../../css/p/pl_xz0b-k.css';
import '../../css/l/l7o8wvbhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f30lcdbvh"/><path class="glltizeaz"/><path class="pl_xz0b-k"/><path class="l7o8wvbhu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:migration"} {...others} />);
}

export default Component;
