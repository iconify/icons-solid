import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh_9mxbcb.css';
import '../../css/p/ppjtsbbch.css';
import '../../css/a/a1u3edbow.css';
import '../../css/q/qwag-nbfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nh_9mxbcb"/><path class="ppjtsbbch"/><path class="a1u3edbow"/><path class="qwag-nbfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-add"} {...others} />);
}

export default Component;
