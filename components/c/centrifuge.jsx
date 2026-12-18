import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvqiplq_b.css';
import '../../css/o/oiho6exsn.css';
import '../../css/d/dnkw7pb5a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bvqiplq_b"/><path class="oiho6exsn"/><path class="dnkw7pb5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:centrifuge"} {...others} />);
}

export default Component;
