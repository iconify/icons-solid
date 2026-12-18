import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e3ccl6i5r.css';
import '../../css/b/b0uqgzb4k.css';
import '../../css/b/bxx7zcbyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e3ccl6i5r"/><circle class="b0uqgzb4k"/><circle class="bxx7zcbyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toilet-paper"} {...others} />);
}

export default Component;
