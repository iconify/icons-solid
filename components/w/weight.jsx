import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9lnuw1-z.css';
import '../../css/l/l1vybdc3l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p9lnuw1-z"/><path class="l1vybdc3l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:weight"} {...others} />);
}

export default Component;
