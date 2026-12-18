import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f7mc3ddll.css';
import '../../css/d/dycxdqobe.css';
import '../../css/l/lf2r26fwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f7mc3ddll"/><circle class="dycxdqobe"/><path class="lf2r26fwc"/><line x1="15.25" x2="18.75" y1="9.5" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rowing"} {...others} />);
}

export default Component;
