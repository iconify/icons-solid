import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lp4jg3kxk.css';
import '../../css/a/atmisihhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lp4jg3kxk"/><path class="atmisihhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:messages-2"} {...others} />);
}

export default Component;
