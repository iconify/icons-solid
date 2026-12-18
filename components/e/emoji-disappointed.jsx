import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4kyzcctb.css';
import '../../css/f/ft2bh7lqy.css';
import '../../css/j/jo7q5jf8u.css';
import '../../css/d/dx2t7acrj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y4kyzcctb"/><path class="ft2bh7lqy"/><path class="jo7q5jf8u"/><path class="dx2t7acrj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-disappointed"} {...others} />);
}

export default Component;
