import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kn99debiz.css';
import '../../css/i/i6ywd3buk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kn99debiz"/><path class="i6ywd3buk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mountain"} {...others} />);
}

export default Component;
