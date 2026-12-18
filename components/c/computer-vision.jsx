import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a18_47b5t.css';
import '../../css/p/peiq2hfxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a18_47b5t"/><circle class="peiq2hfxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:computer-vision"} {...others} />);
}

export default Component;
