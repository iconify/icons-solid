import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w0umpvbkz.css';
import '../../css/a/aiubrjo2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w0umpvbkz"/><path class="aiubrjo2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-field-focus"} {...others} />);
}

export default Component;
