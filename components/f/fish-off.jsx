import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ez2gzbb0n.css';
import '../../css/v/vi53v1bez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ez2gzbb0n"/><circle class="vi53v1bez"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fish-off"} {...others} />);
}

export default Component;
