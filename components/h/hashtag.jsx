import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="10" x2="8" y1="3.5" y2="20.5"/><line x1="16" x2="14" y1="3.5" y2="20.5"/><line x1="4.5" x2="20.5" y1="9" y2="9"/><line x1="3.5" x2="19.5" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hashtag"} {...others} />);
}

export default Component;
