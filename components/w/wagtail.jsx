import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/seri0vq7r.css';
import '../../css/d/dzjh4ackz.css';
import '../../css/v/v45dh0btx.css';
import '../../css/r/rocaflb1b.css';
import '../../css/b/b22o5lbzn.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="seri0vq7r"/><path class="dzjh4ackz"/><path class="v45dh0btx"/><path class="rocaflb1b"/><path class="b22o5lbzn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:wagtail"} {...others} />);
}

export default Component;
