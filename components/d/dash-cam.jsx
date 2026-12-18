import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3712yj6u.css';
import '../../css/y/y79koqb6r.css';
import '../../css/s/s2ax9ibfb.css';
import '../../css/j/j-fhufsmi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l3712yj6u"/><rect class="y79koqb6r"/><circle class="s2ax9ibfb"/><circle class="j-fhufsmi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dash-cam"} {...others} />);
}

export default Component;
