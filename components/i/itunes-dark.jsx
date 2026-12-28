import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i825i9bdg.css';
import '../../css/z/zv1oaegyv.css';
import '../../css/b/bk8o6uekz.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="i825i9bdg"/><path class="zv1oaegyv"/><path class="bk8o6uekz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:itunes-dark"} {...others} />);
}

export default Component;
