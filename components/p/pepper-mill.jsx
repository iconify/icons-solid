import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui8qhkbqm.css';
import '../../css/a/a72a8xpfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ui8qhkbqm"/><line x1="12" x2="12" y1="4.5" y2="2.75"/><path class="a72a8xpfm"/><line x1="7.5" x2="16.5" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pepper-mill"} {...others} />);
}

export default Component;
