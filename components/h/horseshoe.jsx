import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvmxomb3v.css';
import '../../css/l/l4immvaxt.css';
import '../../css/s/sprxf_bqn.css';
import '../../css/j/jft-yybii.css';
import '../../css/s/s4c-7wbdc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gvmxomb3v"/><circle class="l4immvaxt"/><circle class="sprxf_bqn"/><circle class="jft-yybii"/><circle class="s4c-7wbdc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:horseshoe"} {...others} />);
}

export default Component;
