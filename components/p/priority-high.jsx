import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1qswj3bd.css';
import '../../css/x/x9pg_ycce.css';
import '../../css/c/c1i99560w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="6" x2="6" y1="4" y2="14.5"/><circle class="i1qswj3bd"/><line x1="12" x2="12" y1="4" y2="14.5"/><circle class="x9pg_ycce"/><line x1="18" x2="18" y1="4" y2="14.5"/><circle class="c1i99560w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:priority-high"} {...others} />);
}

export default Component;
