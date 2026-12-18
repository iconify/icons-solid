import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zv0jcqhnw.css';
import '../../css/u/uu1rh8-1e.css';
import '../../css/b/bpub_1tec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="zv0jcqhnw"/><path class="uu1rh8-1e"/><path class="bpub_1tec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pregnancy"} {...others} />);
}

export default Component;
