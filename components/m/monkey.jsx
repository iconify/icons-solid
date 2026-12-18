import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f_362pbxn.css';
import '../../css/t/t_xq5lbin.css';
import '../../css/e/e5gyttb1a.css';
import '../../css/u/uk7jj4bdp.css';
import '../../css/l/lru78wbkb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="f_362pbxn"/><path class="t_xq5lbin"/><circle class="e5gyttb1a"/><circle class="uk7jj4bdp"/><path class="lru78wbkb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:monkey"} {...others} />);
}

export default Component;
