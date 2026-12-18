import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d4qw9908u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d4qw9908u"/><line x1="6" x2="19.75" y1="17" y2="17"/><line x1="6" x2="12.5" y1="7" y2="7"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boot"} {...others} />);
}

export default Component;
