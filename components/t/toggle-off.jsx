import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpm_0vb6h.css';
import '../../css/i/iq4ewobxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zpm_0vb6h"/><path class="iq4ewobxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:toggle-off"} {...others} />);
}

export default Component;
