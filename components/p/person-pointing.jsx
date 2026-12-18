import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zzmgo5b7f.css';
import '../../css/t/t4kwglc3m.css';
import '../../css/e/e7_dctbxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="zzmgo5b7f"/><path class="t4kwglc3m"/><rect class="e7_dctbxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-pointing"} {...others} />);
}

export default Component;
