import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h3xfv2dgd.css';
import '../../css/z/zk19u0bsd.css';
import '../../css/b/bt7v1bbzz.css';
import '../../css/l/lvaylwpxr.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="h3xfv2dgd"/><path class="zk19u0bsd"/><path class="bt7v1bbzz"/><path class="lvaylwpxr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:kcl"} {...others} />);
}

export default Component;
