import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fg902mkec.css';
import '../../css/f/f294_rbid.css';
import '../../css/n/nt07a6bti.css';
import '../../css/w/wrck1ebui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fg902mkec"/><circle class="f294_rbid"/><circle class="nt07a6bti"/><circle class="wrck1ebui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jester-hat"} {...others} />);
}

export default Component;
