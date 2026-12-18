import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ogpop3d5c.css';
import '../../css/p/pmrj36b7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ogpop3d5c"/><path class="pmrj36b7t"/><line x1="12" x2="12" y1="12" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:symbol-method"} {...others} />);
}

export default Component;
