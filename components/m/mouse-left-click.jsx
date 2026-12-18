import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccp4pccix.css';
import '../../css/f/faf22nbyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ccp4pccix"/><circle class="faf22nbyn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mouse-left-click"} {...others} />);
}

export default Component;
