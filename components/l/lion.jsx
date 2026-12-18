import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s0uh7kvqu.css';
import '../../css/y/y9l4gd35k.css';
import '../../css/y/yq6q8ktmy.css';
import '../../css/z/zyr0wjjtc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s0uh7kvqu"/><circle class="y9l4gd35k"/><circle class="yq6q8ktmy"/><path class="zyr0wjjtc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lion"} {...others} />);
}

export default Component;
