import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o7h6jveqa.css';
import '../../css/b/bvul5tb7d.css';
import '../../css/i/ip18zabfj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="o7h6jveqa"/><path class="bvul5tb7d"/><path class="ip18zabfj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:yoga-mat"} {...others} />);
}

export default Component;
