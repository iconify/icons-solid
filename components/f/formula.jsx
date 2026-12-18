import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xwt9k9bds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xwt9k9bds"/><line x1="6" x2="11.5" y1="10" y2="10"/><line x1="14" x2="20" y1="11" y2="19"/><line x1="20" x2="14" y1="11" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:formula"} {...others} />);
}

export default Component;
