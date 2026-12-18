import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kxwwyqa6e.css';
import '../../css/g/gsh-v8b3h.css';
import '../../css/o/om1h6gbjj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kxwwyqa6e"/><path class="gsh-v8b3h"/><path class="om1h6gbjj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:diskette"} {...others} />);
}

export default Component;
