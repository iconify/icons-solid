import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gb2mbhbgn.css';
import '../../css/u/uqoac3b9m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gb2mbhbgn"/><path class="uqoac3b9m"/><line x1="7.5" x2="11" y1="15" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:battery-saver"} {...others} />);
}

export default Component;
