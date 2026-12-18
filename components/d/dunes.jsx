import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lcnabu04m.css';
import '../../css/f/f2ti84b3h.css';
import '../../css/t/t2eladc3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lcnabu04m"/><path class="f2ti84b3h"/><circle class="t2eladc3k"/><line x1="2.75" x2="21.25" y1="19.75" y2="19.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dunes"} {...others} />);
}

export default Component;
