import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgqnbny2u.css';
import '../../css/o/oud4hipiw.css';
import '../../css/b/bgfculk0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jgqnbny2u"/><path class="oud4hipiw"/><path class="bgfculk0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:layers"} {...others} />);
}

export default Component;
