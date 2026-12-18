import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c13725bgx.css';
import '../../css/m/mx5t4ln6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c13725bgx"/><path class="mx5t4ln6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-split"} {...others} />);
}

export default Component;
