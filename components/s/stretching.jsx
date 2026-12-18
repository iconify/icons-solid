import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rt51woiwa.css';
import '../../css/f/f2uvsz-le.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rt51woiwa"/><path class="f2uvsz-le"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stretching"} {...others} />);
}

export default Component;
