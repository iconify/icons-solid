import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pe8yp1_-l.css';
import '../../css/u/u9a45yb1d.css';
import '../../css/a/ayld08psy.css';
import '../../css/w/wqbe3ebnz.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="pe8yp1_-l"/><path class="u9a45yb1d"/><path class="ayld08psy"/><path class="wqbe3ebnz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:imba-wordmark"} {...others} />);
}

export default Component;
