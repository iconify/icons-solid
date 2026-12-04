import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o8px3hb-o.css';
import '../../css/z/zf1lt8bvw.css';
import '../../css/k/k3xkpopmq.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="o8px3hb-o"/><path class="zf1lt8bvw"/><path class="k3xkpopmq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:goravel"} {...others} />);
}

export default Component;
