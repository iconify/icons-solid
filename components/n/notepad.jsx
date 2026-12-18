import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jnvucpbsx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jnvucpbsx"/><line x1="8" x2="8" y1="2.75" y2="5.75"/><line x1="12" x2="12" y1="2.75" y2="5.75"/><line x1="16" x2="16" y1="2.75" y2="5.75"/><line x1="8" x2="16" y1="10" y2="10"/><line x1="8" x2="16" y1="13.5" y2="13.5"/><line x1="8" x2="13" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:notepad"} {...others} />);
}

export default Component;
