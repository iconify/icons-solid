import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0cobrb6r.css';
import '../../css/h/hbo4zbb_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i0cobrb6r"/><path class="hbo4zbb_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:link-3"} {...others} />);
}

export default Component;
