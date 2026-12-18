import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n4slcnn4j.css';
import '../../css/x/xxi8w293m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n4slcnn4j"/><circle class="xxi8w293m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:joint"} {...others} />);
}

export default Component;
