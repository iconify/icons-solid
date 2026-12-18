import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cr7v8tb0l.css';
import '../../css/y/y9odwgm9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cr7v8tb0l"/><path class="y9odwgm9v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:rotate-right"} {...others} />);
}

export default Component;
