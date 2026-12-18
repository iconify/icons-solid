import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf2xtpoew.css';
import '../../css/r/r6ewv5nha.css';
import '../../css/j/ja8_bzbrz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rf2xtpoew"/><circle class="r6ewv5nha"/><circle class="ja8_bzbrz"/><line x1="2.75" x2="21.25" y1="20.75" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mine-cart"} {...others} />);
}

export default Component;
