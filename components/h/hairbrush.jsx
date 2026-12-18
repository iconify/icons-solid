import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mp6b4ssxb.css';
import '../../css/v/vve861box.css';
import '../../css/w/wa-wx7bva.css';
import '../../css/y/y9l4gd35k.css';
import '../../css/y/yq6q8ktmy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mp6b4ssxb"/><circle class="vve861box"/><circle class="wa-wx7bva"/><circle class="y9l4gd35k"/><circle class="yq6q8ktmy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hairbrush"} {...others} />);
}

export default Component;
