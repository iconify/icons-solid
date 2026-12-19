import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f48r6gqvq.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/i48k44b9w.css';
import '../../css/b/budq01b4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f48r6gqvq"/><g class="n52mgrb1s"><path class="i48k44b9w"/><path class="budq01b4p"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:main-component-twotone"} {...others} />);
}

export default Component;
