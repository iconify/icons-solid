import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p4zfrxb-a.css';
import '../../css/t/tqx50wilt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p4zfrxb-a"/><path class="tqx50wilt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nebulizer"} {...others} />);
}

export default Component;
