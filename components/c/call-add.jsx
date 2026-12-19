import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/t/tkf4gfb4w.css';
import '../../css/b/b4wq13baw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><path class="tkf4gfb4w"/><path class="b4wq13baw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-add"} {...others} />);
}

export default Component;
