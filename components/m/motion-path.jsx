import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w65t7vpsn.css';
import '../../css/d/d8_v1ebkw.css';
import '../../css/j/jsup6pb0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="w65t7vpsn"/><path class="d8_v1ebkw"/><circle class="jsup6pb0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:motion-path"} {...others} />);
}

export default Component;
