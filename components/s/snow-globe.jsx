import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ls5lcbbpx.css';
import '../../css/s/s3nmu-b3v.css';
import '../../css/b/b0u-0fmho.css';
import '../../css/l/l20l3noqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ls5lcbbpx"/><path class="s3nmu-b3v"/><line x1="12" x2="12" y1="11.5" y2="13.25"/><circle class="b0u-0fmho"/><circle class="l20l3noqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:snow-globe"} {...others} />);
}

export default Component;
