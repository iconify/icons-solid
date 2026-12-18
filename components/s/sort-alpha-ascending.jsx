import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gt6e399ei.css';
import '../../css/i/ieqnn4bqz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="6.5" x2="6.5" y1="20" y2="4"/><path class="gt6e399ei"/><line x1="15" x2="19" y1="8" y2="8"/><path class="ieqnn4bqz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sort-alpha-ascending"} {...others} />);
}

export default Component;
