import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l97hzrb6w.css';
import '../../css/x/xn6e38btf.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/c/cubv_ibhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l97hzrb6w"/><circle class="xn6e38btf"/><circle class="k5cuun4bu"/><path class="cubv_ibhf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:password-alert"} {...others} />);
}

export default Component;
