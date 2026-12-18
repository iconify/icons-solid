import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebtan7blo.css';
import '../../css/f/f9jdxcc0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ebtan7blo"/><path class="f9jdxcc0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wallet"} {...others} />);
}

export default Component;
