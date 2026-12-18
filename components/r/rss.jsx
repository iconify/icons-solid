import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jr3xvwvkn.css';
import '../../css/q/qwx6h4bis.css';
import '../../css/x/xl9ogublu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jr3xvwvkn"/><path class="qwx6h4bis"/><path class="xl9ogublu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rss"} {...others} />);
}

export default Component;
