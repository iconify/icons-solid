import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c12lieb5b.css';
import '../../css/z/z6nxt7brb.css';
import '../../css/v/v29mq_bzi.css';
import '../../css/u/uubu8jdxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c12lieb5b"/><path class="z6nxt7brb"/><path class="v29mq_bzi"/><path class="uubu8jdxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card"} {...others} />);
}

export default Component;
