import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vnmts-bar.css';
import '../../css/k/kmu6vebbo.css';
import '../../css/v/viarzs5ea.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="vnmts-bar"/><path class="kmu6vebbo"/><path class="viarzs5ea"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ga-4x3"} {...others} />);
}

export default Component;
