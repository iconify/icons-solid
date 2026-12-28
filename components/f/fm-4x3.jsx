import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/loxjsacwk.css';
import '../../css/c/ci3ecjbnd.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="loxjsacwk"/><path class="ci3ecjbnd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:fm-4x3"} {...others} />);
}

export default Component;
