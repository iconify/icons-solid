import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xs-lf1bab.css';
import '../../css/b/bzc3crb7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xs-lf1bab"/><path class="bzc3crb7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:knot"} {...others} />);
}

export default Component;
