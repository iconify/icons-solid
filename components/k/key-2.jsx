import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e2nw1nb8z.css';
import '../../css/z/z_ze1cwut.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e2nw1nb8z"/><path class="z_ze1cwut"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:key-2"} {...others} />);
}

export default Component;
