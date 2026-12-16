import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tzd6heb8o.css';
import '../../css/i/ii03iachu.css';
import '../../css/t/t6x4nicxz.css';
import '../../css/j/j_-c6wgym.css';

const viewBox = {"width":48,"height":48};
const content = `<path class="tzd6heb8o"/><path class="ii03iachu"/><path class="t6x4nicxz"/><path class="j_-c6wgym"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:zectrix"} {...others} />);
}

export default Component;
