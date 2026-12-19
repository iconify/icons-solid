import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfii-0k4v.css';
import '../../css/z/zdp-wib8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rfii-0k4v"/><path class="zdp-wib8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:loyalty"} {...others} />);
}

export default Component;
