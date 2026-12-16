import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k-hofmb3q.css';
import '../../css/i/i93vkj6_n.css';
import '../../css/l/lh5r7tb7u.css';
import '../../css/m/mp4hzfbqe.css';
import '../../css/o/o5af70bza.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k-hofmb3q wm-k"/><path class="i93vkj6_n wm-k"/><path class="lh5r7tb7u wm-k"/><path class="mp4hzfbqe wm-k"/><path class="o5af70bza wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:beef"} {...others} />);
}

export default Component;
