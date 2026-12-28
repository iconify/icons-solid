import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f55td252r.css';
import '../../css/j/j139lb1ww.css';
import '../../css/z/zjvfijbgu.css';
import '../../css/w/wuxe7hdbh.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="f55td252r"/><path class="j139lb1ww"/><path class="zjvfijbgu"/><path class="wuxe7hdbh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cd-1x1"} {...others} />);
}

export default Component;
