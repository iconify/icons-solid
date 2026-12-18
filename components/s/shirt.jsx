import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x8k7at3uc.css';
import '../../css/l/lk_vj8b7q.css';
import '../../css/j/j8fke7y4e.css';
import '../../css/n/nmdbwgbnz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x8k7at3uc"/><path class="lk_vj8b7q"/><circle class="j8fke7y4e"/><circle class="nmdbwgbnz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shirt"} {...others} />);
}

export default Component;
