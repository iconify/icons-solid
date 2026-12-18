import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxmmlhbtw.css';
import '../../css/m/m-6tq_x6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bxmmlhbtw"/><circle class="m-6tq_x6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:baseball-bat"} {...others} />);
}

export default Component;
